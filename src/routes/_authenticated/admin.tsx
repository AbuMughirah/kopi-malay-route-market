import { useAdminI18n } from "@/hooks/use-admin-i18n";
import { createFileRoute, Link, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { OwnerPinButton } from "@/components/admin/OwnerPinDialog";

export const Route = createFileRoute("/_authenticated/admin")({ staticData: { sitemap: false },
  beforeLoad: async ({ context }) => {
    const { data } = await supabase.rpc("has_role", { _user_id: context.user.id, _role: "admin" });
    if (!data) throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Kopi Malay" },
      { name: "description", content: "Kopi Malay store administration." },
      { property: "og:title", content: "Admin Dashboard — Kopi Malay" },
      { property: "og:description", content: "Store administration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLayout,
});

const TABS = [
  { to: "/admin", label: "Orders", exact: true },
  { to: "/admin/income", label: "Income" },
  { to: "/admin/products", label: "Products & Stock" },
  { to: "/admin/promos", label: "Promo Codes" },
  { to: "/admin/towing", label: "Towing Requests" },
  { to: "/admin/users", label: "Users" },
  { to: "/admin/analytics", label: "Analytics" },
] as const;

function AdminLayout() {
  const { a, lang, setLang } = useAdminI18n();
  const { user } = Route.useRouteContext();
  const [isOwner, setIsOwner] = useState(false);
  useEffect(() => {
    supabase.rpc("has_role", { _user_id: user.id, _role: "owner" }).then(({ data }) => setIsOwner(Boolean(data)));
  }, [user.id]);
  const tabs = TABS.filter((t) => !["/admin/users", "/admin/income"].includes(t.to) || isOwner);
  return (
    <div className="mx-auto w-full max-w-[1400px] px-3 py-5 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="min-w-0 basis-full font-display text-xl font-bold uppercase sm:flex-1 sm:basis-auto sm:text-3xl">{a("Admin dashboard")}</h1>
        <div className="flex flex-wrap items-center justify-end gap-2"><div role="group" aria-label="Admin language" className="flex gap-1"><Button size="sm" variant={lang !== "th" ? "default" : "outline"} aria-pressed={lang !== "th"} onClick={() => setLang("en")}>EN</Button><Button size="sm" variant={lang === "th" ? "default" : "outline"} aria-pressed={lang === "th"} onClick={() => setLang("th")}>ไทย</Button></div><OwnerPinButton /></div>
      </div>
      <nav aria-label={a("Admin sections")} className="sticky top-0 z-20 -mx-3 mt-4 border-b bg-background px-3 sm:mx-0 sm:px-0">
        <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((t) => (
            <Link key={t.to} to={t.to} activeOptions={{ exact: "exact" in t }} className="shrink-0 whitespace-nowrap border-b-2 border-transparent px-3 py-3 font-display text-xs font-semibold uppercase text-muted-foreground hover:text-foreground sm:text-sm [&.active]:border-foreground [&.active]:text-foreground">
              {a(t.label)}
            </Link>
          ))}
        </div>
      </nav>
      <div className="mt-5 min-w-0 sm:mt-6 [&_table]:min-w-full">
        <Outlet />
      </div>
    </div>
  );
}
