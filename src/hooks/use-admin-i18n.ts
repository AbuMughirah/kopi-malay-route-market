import { useI18n } from "./use-i18n";
import { adminText, adminStatus } from "@/lib/i18n/admin";

export function useAdminI18n() {
  const { lang, setLang } = useI18n();
  return { lang, setLang, a: (text: string, values?: Record<string, string | number>) => adminText(lang, text, values), statusLabel: (status: string) => adminStatus(lang, status) };
}
