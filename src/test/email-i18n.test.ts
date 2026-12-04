import { describe, expect, it } from "vitest";
import { resolveEmailLang } from "@/lib/email-i18n";
import { template as received } from "@/lib/email-templates/order-received";
import { template as shipped } from "@/lib/email-templates/order-shipped";
import { template as link } from "@/lib/email-templates/order-tracking-link";
import { buildShippedEmail } from "@/lib/order-shipped";

describe("customer email language", () => {
  it("uses the saved checkout language", () => expect(resolveEmailLang("ms", "thb")).toBe("ms"));
  it("falls back to Thai for THB orders and English otherwise", () => {
    expect(resolveEmailLang(undefined, "thb")).toBe("th");
    expect(resolveEmailLang(undefined, "myr")).toBe("en");
    expect(resolveEmailLang("xx", "myr")).toBe("en");
  });
  it("subjects follow the language", () => {
    expect(received.subject({ orderNumber: "KM-12345", lang: "ms" })).toBe("Pesanan KM-12345 diterima — Kopi Malay");
    expect(shipped.subject({ orderNumber: "KM-12345", lang: "th" })).toBe("คำสั่งซื้อ KM-12345 จัดส่งแล้ว — Kopi Malay");
    expect(link.subject({ orderNumber: "KM-12345" })).toBe("Your status link for order KM-12345 — Kopi Malay");
  });
  it("shipped email uses the customer's saved language, not the staff's", () => {
    const mail = buildShippedEmail({ id: "1", order_number: "KM-12345", guest_email: "a@b.com", currency: "myr", access_token: null,
      shipping_address: { name: "A", country: "Malaysia", language: "ms" },
      order_items: [{ product_name: "Route 1 Official Jersey", selected_variant: "L", quantity: 1 }] }, "630012345678", false);
    expect(mail?.templateData.lang).toBe("ms");
    expect(mail?.templateData.items[0]).toBe("Route 1 Official Jersey (Saiz L) × 1");
  });
});
