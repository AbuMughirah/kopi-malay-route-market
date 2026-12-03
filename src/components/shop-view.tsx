import { useI18n } from "@/hooks/use-i18n";
import { catName, fill, sectionName } from "@/lib/i18n/dictionary";
import { Link, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { categoriesQuery, productsQuery } from "@/lib/queries";
import { effectivePrice } from "@/lib/shop";
import { ProductCard } from "./product-card";

export type ShopSearch = { q?: string | undefined; sort?: "featured" | "price-asc" | "price-desc" | undefined };

export function validateShopSearch(s: Record<string, unknown>): ShopSearch {
  const sort = s["sort"] === "price-asc" || s["sort"] === "price-desc" ? s["sort"] : undefined;
  return { q: typeof s["q"] === "string" && s["q"] ? s["q"] : undefined, sort };
}

import { splitSections } from "@/lib/shop-sections";

export function ShopView({ category, search }: { category?: string; search: ShopSearch }) {
  const { data: products } = useSuspenseQuery(productsQuery);
  const { data: categories } = useSuspenseQuery(categoriesQuery);
  const navigate = useNavigate();
  const { t, lang } = useI18n();
  const current = categories.find((c) => c.slug === category);

  let list = products.filter((p) => !category || p.category_slug === category);
  if (search.q) {
    const q = search.q.toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }
  if (search.sort === "price-asc") list = [...list].sort((a, b) => effectivePrice(a) - effectivePrice(b));
  else if (search.sort === "price-desc") list = [...list].sort((a, b) => effectivePrice(b) - effectivePrice(a));
  else list = [...list].sort((a, b) => Number(b.is_featured) - Number(a.is_featured));

  const sections = search.q ? null : splitSections(category, list);
  const tab = "whitespace-nowrap rounded-full border px-4 py-1.5 font-display text-sm font-medium transition-colors";
  const on = "border-ink bg-ink text-ink-foreground";
  const off = "bg-card hover:border-ink";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold uppercase md:text-5xl">{current ? catName(lang, current.slug, current.name) : t("cat.all")}</h1>
      {search.q && <p className="mt-2 text-muted-foreground">{fill(t("shop.results"), { q: search.q })}</p>}
      <div className="mt-6 flex items-center gap-4">
        <div className="-mx-4 flex flex-1 gap-2 overflow-x-auto px-4 pb-1">
          <Link to="/shop" search={{ q: search.q }} className={`${tab} ${!category ? on : off}`}>{t("shop.all")}</Link>
          {categories.map((c) => (
            <Link key={c.slug} to="/shop/$category" params={{ category: c.slug }} search={{ q: search.q }} className={`${tab} ${category === c.slug ? on : off}`}>{catName(lang, c.slug, c.name)}</Link>
          ))}
        </div>
        <select
          aria-label={t("shop.sort")}
          value={search.sort ?? "featured"}
          onChange={(e) => navigate({ to: ".", search: (prev: ShopSearch) => ({ ...prev, sort: e.target.value === "featured" ? undefined : (e.target.value as ShopSearch["sort"]) }) })}
          className="hidden rounded-md border bg-card px-3 py-1.5 text-sm sm:block"
        >
          <option value="featured">{t("shop.featured")}</option>
          <option value="price-asc">{t("shop.priceAsc")}</option>
          <option value="price-desc">{t("shop.priceDesc")}</option>
        </select>
      </div>
      {list.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">{t("shop.empty")}</p>
      ) : (
        (sections ?? [{ title: "", items: list }]).map((sec) => (
          <section key={sec.title || "all"} className="mt-8">
            {sec.title && <h2 className="border-b pb-2 font-display text-xl font-bold uppercase md:text-2xl">{sectionName(lang, sec.title)}</h2>}
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              {sec.items.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
