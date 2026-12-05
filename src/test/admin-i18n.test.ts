import { describe, expect, it } from "vitest";
import { adminText, adminStatus } from "@/lib/i18n/admin";

describe("staff presentation interpolation", () => {
  it("preserves references, literal dollar signs and non-Latin customer data", () => {
    expect(adminText("en", "{ref} / {name} / {amount}", { ref: "KM-56195", name: "สมชาย $&", amount: 1016 })).toBe("KM-56195 / สมชาย $& / 1016");
  });
  it("keeps unresolved placeholders instead of inventing operational values", () => {
    expect(adminText("th", "{known} {missing}", { known: 0 })).toBe("0 {missing}");
  });
  it("preserves unknown diagnostics and status values", () => {
    expect(adminText("th", "POS reconciliation #0047")).toBe("POS reconciliation #0047");
    expect(adminStatus("th", "future_state")).toBe("future state");
  });
});
