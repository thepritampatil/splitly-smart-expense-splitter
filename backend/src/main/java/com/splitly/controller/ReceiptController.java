package com.splitly.controller;

import com.splitly.dto.ReceiptScanResult;
import com.splitly.service.ReceiptOcrService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/receipts")
@RequiredArgsConstructor
public class ReceiptController {

    private final ReceiptOcrService ocrService;

    /**
     * POST /api/receipts/scan
     *
     * Accepts a multipart image, runs OCR, and returns structured extraction.
     * Never persists the file or creates an expense. The caller must explicitly
     * create an expense after reviewing the result.
     *
     * Authentication is required (any group member may use this).
     */
    @PostMapping("/scan")
    public ResponseEntity<ReceiptScanResult> scanReceipt(
            @RequestParam("file") MultipartFile file,
            Authentication auth) {

        // auth is guaranteed non-null by Spring Security filter chain
        ReceiptScanResult result = ocrService.scan(file);
        return ResponseEntity.ok(result);
    }
}
