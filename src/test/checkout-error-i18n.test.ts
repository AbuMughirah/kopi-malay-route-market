import { describe, expect, it } from "vitest";
import { checkoutErrors } from "@/lib/checkout-validation";
import { checkoutError, DICT, LANGS } from "@/lib/i18n/dictionary";

describe("checkoutError", () => {
  it("translates every checkout validation message", () => {
    const errs = checkoutErrors({ name: "", phone: "", email: "", address: "", city: "", postcode: "", state: "", country: "X" }, null);
    for (const msg of Object.values(errs)) {
      expect(checkoutError("ms", msg!)).not.toBe(msg);
      expect(checkoutError("th", msg!)).not.toBe(msg);
    }
  });
  it("passes unknown text through", () => expect(checkoutError("th", "Other")).toBe("Other"));
  it("has ce keys in every language", () => { for (const l of LANGS) expect(DICT[l]["ce.receipt"]).toBeTruthy(); });
});
