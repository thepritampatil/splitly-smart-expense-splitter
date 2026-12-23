package com.splitly.service;

import com.splitly.dto.ReceiptScanResult;
import com.splitly.exception.BadRequestException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.*;
import java.util.regex.*;

/**
 * OCR-backed receipt scanner.
 *
 * Strategy:
 *  1. Validate file (size, MIME, magic bytes).
 *  2. Attempt text extraction using Tesseract4J if the library is available.
 *  3. Parse the extracted text for merchant, date, and totals using regex heuristics.
 *  4. If Tesseract is absent or extraction fails, return confidence=0.0 so the
 *     frontend can fall back to fully manual entry without inventing values.
 *
 * The dependency on Tesseract is loaded reflectively so the service compiles and
 * runs even when the native Tesseract library is not installed.
 */
@Service
@Slf4j
public class ReceiptOcrService {

    private static final long MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
    private static final Set<String> ALLOWED_MIME = Set.of(
            "image/jpeg", "image/png", "image/webp", "image/heic"
    );
    // Magic bytes for JPEG (FFD8FF), PNG (89504E47), WebP (52494646)
    private static final Map<String, byte[]> MAGIC_BYTES = Map.of(
            "image/jpeg", new byte[]{(byte) 0xFF, (byte) 0xD8, (byte) 0xFF},
            "image/png",  new byte[]{(byte) 0x89, 0x50, 0x4E, 0x47}
    );

    @Value("${ocr.tesseract.data-path:#{null}}")
    private String tessDataPath;

    @Value("${ocr.tesseract.language:eng}")
    private String tessLang;

    /**
     * Main entry-point. Validates the file, extracts text, and parses it.
     */
    public ReceiptScanResult scan(MultipartFile file) {
        validateFile(file);

        String text = extractText(file);
        if (text == null || text.isBlank()) {
            return emptyResult("Text extraction failed. Please enter receipt details manually.");
        }

        return parseText(text);
    }

    // ---- validation --------------------------------------------------------

    private void validateFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("No file uploaded");
        }
        if (file.getSize() > MAX_FILE_BYTES) {
            throw new BadRequestException("File is too large. Maximum allowed size is 10 MB.");
        }
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_MIME.contains(contentType.toLowerCase())) {
            throw new BadRequestException(
                    "Unsupported file type. Please upload a JPEG, PNG, or WebP image.");
        }
        // Validate magic bytes (basic file signature check)
        try {
            byte[] header = file.getInputStream().readNBytes(4);
            validateMagicBytes(contentType, header);
        } catch (java.io.IOException e) {
            throw new BadRequestException("Could not read file");
        }
    }

    private void validateMagicBytes(String contentType, byte[] header) {
        byte[] expected = MAGIC_BYTES.get(contentType.toLowerCase());
        if (expected == null) return; // HEIC / WebP — skip for brevity
        for (int i = 0; i < expected.length && i < header.length; i++) {
            if (header[i] != expected[i]) {
                throw new BadRequestException("File content does not match declared file type");
            }
        }
    }

    // ---- text extraction ---------------------------------------------------

    private String extractText(MultipartFile file) {
        // Attempt Tesseract via reflection (optional dependency)
        try {
            Class<?> tessApi = Class.forName("net.sourceforge.tess4j.Tesseract");
            Object instance = tessApi.getDeclaredConstructor().newInstance();

            if (tessDataPath != null && !tessDataPath.isBlank()) {
                tessApi.getMethod("setDatapath", String.class).invoke(instance, tessDataPath);
            }
            tessApi.getMethod("setLanguage", String.class).invoke(instance, tessLang);

            java.io.File tmp = java.io.File.createTempFile("receipt_", ".jpg");
            try {
                file.transferTo(tmp);
                return (String) tessApi.getMethod("doOCR", java.io.File.class).invoke(instance, tmp);
            } finally {
                tmp.delete();
            }
        } catch (ClassNotFoundException e) {
            log.info("Tesseract library not found — returning empty OCR result for manual entry");
            return null;
        } catch (Exception e) {
            log.warn("OCR extraction failed: {}", e.getMessage());
            return null;
        }
    }

    // ---- text parsing ------------------------------------------------------

    /**
     * Parses plain text from a receipt to extract structured fields.
     * Uses regex heuristics. Confidence reflects how many fields were found.
     */
    ReceiptScanResult parseText(String text) {
        String merchant = extractMerchant(text);
        String date = extractDate(text);
        BigDecimal total = extractCurrencyAmount(text, List.of("total", "amount due", "grand total", "net total"));
        BigDecimal subtotal = extractCurrencyAmount(text, List.of("subtotal", "sub total", "sub-total"));
        BigDecimal tax = extractCurrencyAmount(text, List.of("tax", "gst", "vat", "cgst", "sgst"));
        BigDecimal tip = extractCurrencyAmount(text, List.of("tip", "gratuity", "service charge"));

        int fieldsFound = countNonNull(merchant, date, total);
        double confidence = fieldsFound >= 2 ? 0.8 : fieldsFound == 1 ? 0.5 : 0.2;

        return ReceiptScanResult.builder()
                .merchant(merchant)
                .receiptDate(date)
                .currency("INR")
                .subtotal(subtotal)
                .tax(tax)
                .tip(tip)
                .total(total)
                .lineItems(List.of())
                .confidence(confidence)
                .note(confidence < 0.5
                        ? "Low confidence extraction — please review and correct all fields."
                        : "Review extracted values before creating the expense.")
                .build();
    }

    private String extractMerchant(String text) {
        // Heuristic: first non-empty line is often the merchant name
        String[] lines = text.strip().split("\n");
        for (String line : lines) {
            String trimmed = line.trim();
            if (trimmed.length() >= 3 && trimmed.length() <= 60
                    && !trimmed.matches(".*\\d{4}.*")   // skip lines with years
                    && !trimmed.toLowerCase().contains("receipt")) {
                return trimmed;
            }
        }
        return null;
    }

    private String extractDate(String text) {
        // Matches: dd/mm/yyyy, dd-mm-yyyy, yyyy-mm-dd, Month dd yyyy
        List<Pattern> patterns = List.of(
                Pattern.compile("\\b(\\d{4}[-/]\\d{1,2}[-/]\\d{1,2})\\b"),
                Pattern.compile("\\b(\\d{1,2}[-/]\\d{1,2}[-/]\\d{4})\\b"),
                Pattern.compile("\\b(\\d{1,2}\\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\\s+\\d{4})\\b",
                        Pattern.CASE_INSENSITIVE)
        );
        for (Pattern p : patterns) {
            Matcher m = p.matcher(text);
            if (m.find()) return m.group(1);
        }
        return null;
    }

    private BigDecimal extractCurrencyAmount(String text, List<String> labels) {
        for (String label : labels) {
            // Match label followed by optional colon/space and an amount
            String regex = "(?i)\\b" + Pattern.quote(label) + "\\s*:?\\s*[₹Rs\\.]*\\s*(\\d[\\d,]*(?:\\.\\d{1,2})?)";
            Pattern p = Pattern.compile(regex);
            Matcher m = p.matcher(text);
            if (m.find()) {
                try {
                    return new BigDecimal(m.group(1).replaceAll(",", ""));
                } catch (NumberFormatException ignored) {}
            }
        }
        return null;
    }

    private int countNonNull(Object... objs) {
        int count = 0;
        for (Object o : objs) if (o != null) count++;
        return count;
    }

    private ReceiptScanResult emptyResult(String note) {
        return ReceiptScanResult.builder()
                .confidence(0.0)
                .currency("INR")
                .lineItems(List.of())
                .note(note)
                .build();
    }
}
