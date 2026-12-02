import { describe, expect, it } from "vitest";
import { authError, submitOrderError } from "@/lib/i18n/dictionary";

describe("order submit errors", () => {
  it("translates stock shortage with product and count", () => {
    expect(submitOrderError("ms", "Only 2 left of KM TEE (Size L). Please reduce the quantity.")).toBe("Hanya tinggal 2 untuk KM TEE (Size L). Sila kurangkan kuantiti.");
  });
  it("translates size requirement in Thai", () => {
    expect(submitOrderError("th", "Please choose a size for KM TEE.")).toBe("กรุณาเลือกไซซ์สำหรับ KM TEE");
  });
  it("routes promo errors through promo mapping", () => {
    expect(submitOrderError("ms", "Promo code: Invalid or expired promo code")).not.toMatch(/Invalid/);
  });
  it("passes unknown text through", () => {
    expect(submitOrderError("th", "Something odd")).toBe("Something odd");
  });
});

describe("auth errors", () => {
  it("maps wrong credentials", () => {
    expect(authError("ms", "Invalid login credentials")).toBe("E-mel atau kata laluan tidak betul.");
    expect(authError("th", "User already registered")).toBe("อีเมลนี้ลงทะเบียนแล้ว กรุณาเข้าสู่ระบบ");
  });
  it("passes unknown text through", () => {
    expect(authError("ms", "Weird")).toBe("Weird");
  });
});
