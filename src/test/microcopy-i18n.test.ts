import { describe, expect, it } from "vitest";
import { contactLabel, customerStatusLabel, sectionName } from "@/lib/i18n/dictionary";

describe("customer microcopy translations", () => {
  it("translates order statuses and keeps unknown ones readable", () => {
    expect(customerStatusLabel("th", "shipped")).toBe("จัดส่งแล้ว");
    expect(customerStatusLabel("ms", "verifying")).toBe(customerStatusLabel("ms", "pending_verification"));
    expect(customerStatusLabel("en", "verified")).toBe("Payment Verified - Preparing for Shipment");
    expect(customerStatusLabel("th", "on_hold")).toBe("on hold");
  });
  it("translates shop sections and contact options", () => {
    expect(sectionName("th", "T-shirts")).toBe("เสื้อยืด");
    expect(sectionName("ms", "Unknown")).toBe("Unknown");
    expect(contactLabel("ms", "phone", "Phone call")).toBe("Panggilan telefon");
    expect(contactLabel("th", "whatsapp", "WhatsApp")).toBe("WhatsApp");
  });
});
