import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { toast } from "sonner";
import { PENDING_PROMO_KEY, WELCOME_CODE } from "@/lib/promo";
import loop from "@/assets/mae-hong-son-loop.avif.asset.json";
import { useI18n } from "@/hooks/use-i18n";
import { fill, translate } from "@/lib/i18n/dictionary";
import { Button } from "@/components/ui/button";

export const WELCOME_TITLE = translate("en", "wb.title");
const SEEN_KEY = "km_welcome_popup_seen";
const stage = () => localStorage.setItem(PENDING_PROMO_KEY, WELCOME_CODE);

function CodeChip() {
  const { t } = useI18n();
  const copy = async (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation(); stage();
    try { await navigator.clipboard.writeText(WELCOME_CODE); toast.success(fill(t("wb.copied"), { code: WELCOME_CODE })); }
    catch { toast(fill(t("wb.copyFallback"), { code: WELCOME_CODE })); }
  };
  return (
    <Button variant="ghost" type="button" onClick={copy} className="h-auto gap-2 border-2 border-dashed border-current px-4 py-2 font-mono text-sm font-bold">
      {t("wb.code")}: {WELCOME_CODE} <span className="font-sans text-xs font-normal underline">{t("wb.copy")}</span>
    </Button>
  );
}

export function WelcomeBanner() {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12">
      <div className="grid overflow-hidden rounded-lg bg-ink text-ink-foreground md:grid-cols-2">
        <img src={loop.url} alt={t("wb.imageAlt")} loading="lazy" className="h-auto w-full" />
        <div className="flex flex-col items-center justify-center gap-4 p-6 text-center md:p-10">
          <h2 className="font-display text-2xl font-bold uppercase md:text-4xl lg:text-5xl">{t("wb.title")}</h2>
          <CodeChip />
          <Button asChild variant="outline" className="h-auto whitespace-normal px-6 py-3 font-display font-semibold uppercase text-foreground"><Link to="/auth" search={{ mode: "signup" }} onClick={stage}>{t("wb.create")}</Link></Button>
        </div>
      </div>
    </section>
  );
}

/** First-visit popup: guests only, after 4s, shown once per device. */
export function WelcomePopup() {
  const { t } = useI18n();
  const { user } = useCart();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (user || localStorage.getItem(SEEN_KEY)) return;
    const t = setTimeout(() => setOpen(true), 4000);
    return () => clearTimeout(t);
  }, [user]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  function dismiss() { localStorage.setItem(SEEN_KEY, "1"); setOpen(false); }
  if (!open || user) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4" onClick={dismiss} role="dialog" aria-modal="true" aria-label={t("wb.title")}>
      <div className="relative max-h-[95vh] w-full max-w-md overflow-y-auto rounded-lg bg-background" onClick={(e) => e.stopPropagation()}>
        <Button variant="ghost" size="icon" aria-label={t("wp.close")} onClick={dismiss} className="absolute right-2 top-2 z-10 size-10 rounded-full bg-background/90 text-foreground"><X className="size-5" /></Button>
        <img src={loop.url} alt={t("wb.imageAlt")} className="mx-auto block max-h-[40vh] w-auto bg-ink object-contain" />
        <div className="p-6 text-center">
          <h2 className="font-display text-2xl font-bold uppercase">{t("wb.title")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{fill(t("wp.body"), { code: WELCOME_CODE })}</p>
          <div className="mt-4"><CodeChip /></div>
          <Button asChild className="mt-5 h-auto w-full whitespace-normal px-6 py-3 font-display font-semibold uppercase"><Link to="/auth" search={{ mode: "signup" }} onClick={() => { stage(); dismiss(); }}>{t("wb.create")}</Link></Button>
        </div>
      </div>
    </div>
  );
}
