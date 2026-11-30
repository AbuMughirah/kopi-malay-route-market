import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Ruler } from "lucide-react";
import { changeItemSize, getSizeOptions, type SizeOption } from "@/lib/size-exchange.functions";
import { useI18n } from "@/hooks/use-i18n";
import { fill, type MsgKey } from "@/lib/i18n/dictionary";
import { MAX_SIZE_CHANGES, SIZE_CHANGE_ERRORS } from "@/lib/size-exchange";

const errorKeys: Record<string, MsgKey> = { not_found: "sz.notFound", locked: "sz.locked", same: "sz.same", duplicate: "sz.duplicate", limit: "sz.limit", sold_out: "sz.justSoldOut", not_apparel: "sz.notApparel" };

/** Customer self-service apparel size change for an order still Pending Verification. Exchange only, no refund. */
export function SizeChange({ orderId, onChanged }: { orderId: string; onChanged: () => void }) {
  const { t } = useI18n();
  const load = useServerFn(getSizeOptions);
  const change = useServerFn(changeItemSize);
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<SizeOption[] | null>(null);
  const [pick, setPick] = useState<{ itemId: string; size: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const start = async () => {
    setOpen(true); setOptions(null); setPick(null);
    try { setOptions(await load({ data: { orderId } })); } catch { setOptions([]); }
  };
  const save = async () => {
    if (!pick) return;
    setBusy(true);
    try {
      const r = await change({ data: { orderId, ...pick } });
      if (r.ok) { toast.success(t("sz.success")); setOpen(false); onChanged(); }
      else {
        const code = Object.keys(SIZE_CHANGE_ERRORS).find((key) => SIZE_CHANGE_ERRORS[key] === r.error);
        toast.error(fill(t((code ? errorKeys[code] : undefined) ?? "sz.error"), { n: MAX_SIZE_CHANGES }));
      }
    } catch { toast.error(t("sz.error")); }
    setBusy(false);
  };

  return (
    <>
      <Button type="button" variant="outline" size="sm" onClick={start} className="w-full gap-2 sm:w-auto"><Ruler className="size-4" aria-hidden />{t("sz.button")}</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("sz.title")}</DialogTitle>
            <DialogDescription>{t("sz.rules")}</DialogDescription>
          </DialogHeader>
          {options == null ? <p className="text-sm text-muted-foreground">{t("sz.loading")}</p> : !options.length ? (
            <p className="text-sm text-muted-foreground">{t("sz.empty")}</p>
          ) : (
            <div className="space-y-4">
              {options.map((o) => (
                <div key={o.itemId} className="space-y-2">
                  <p className="text-sm font-medium">{o.name} × {o.quantity} <span className="text-muted-foreground">{fill(t("sz.current"), { s: o.current })}</span></p>
                  <div className="flex flex-wrap gap-2">
                    {o.choices.map((c) => {
                      const on = pick?.itemId === o.itemId && pick.size === c.size;
                      return (
                        <Button variant="outline" key={c.size} type="button" disabled={c.disabled} aria-pressed={on} onClick={() => setPick({ itemId: o.itemId, size: c.size })}
                          className={`min-w-12 rounded-md border px-3 py-1.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${on ? "border-foreground bg-foreground text-background" : ""}`}>
                          {c.size}{c.size !== o.current && c.left === 0 ? t("sz.soldOut") : ""}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>{t("sz.cancel")}</Button>
            <Button type="button" disabled={!pick || busy} onClick={save}>{busy ? t("sz.saving") : t("sz.confirm")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
