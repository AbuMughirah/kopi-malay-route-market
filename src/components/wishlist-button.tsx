import { Heart } from "lucide-react";
import { toast } from "sonner";
import { useWishlist } from "@/hooks/use-wishlist";
import { useI18n } from "@/hooks/use-i18n";
import { fill } from "@/lib/i18n/dictionary";

export function WishlistButton({ productId, name, className = "" }: { productId: string; name: string; className?: string }) {
  const { has, toggle } = useWishlist();
  const { t } = useI18n();
  const on = has(productId);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={fill(t(on ? "wl.removeAria" : "wl.saveAria"), { name })}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); void toggle(productId); toast.success(t(on ? "wl.removed" : "wl.saved")); }}
      className={`grid size-9 place-items-center rounded-full border bg-background/90 text-foreground shadow-sm hover:bg-background ${className}`}
    >
      <Heart className={`size-4 ${on ? "fill-current" : ""}`} />
    </button>
  );
}
