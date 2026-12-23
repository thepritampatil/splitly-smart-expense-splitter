package com.splitly.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReceiptScanResult {

    /** Merchant / vendor name extracted from receipt */
    public String merchant;

    /** Date on the receipt (ISO-8601 format, e.g. "2026-10-15") */
    public String receiptDate;

    /** Currency code (e.g. INR) */
    public String currency;

    /** Subtotal before tax/tip */
    public BigDecimal subtotal;

    /** Tax amount */
    public BigDecimal tax;

    /** Tip amount */
    public BigDecimal tip;

    /** Final total */
    public BigDecimal total;

    /** Individual line items when available */
    public List<LineItem> lineItems;

    /**
     * 0.0 = completely failed / manual entry required.
     * 0.5 = partial extraction.
     * 1.0 = high confidence.
     */
    public double confidence;

    /** Human-readable note about the extraction quality */
    public String note;

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class LineItem {
        public String description;
        public int quantity;
        public BigDecimal unitPrice;
        public BigDecimal total;
    }
}
