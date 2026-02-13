"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { generateStaticParams } from "@/util/generateStaticParams";

const localeLabels: Record<string, string> = {
  en: "🇺🇸 English",
  kh: "🇰🇭 Khmer",
  fr: "🇫🇷 Français",
};

const SwitchLanguage = () => {
  const router = useRouter();
  const pathname = usePathname(); // e.g., /en/products/1
  const searchParams = useSearchParams(); // e.g., ?page=2
  const currentLocale = useLocale(); // e.g., 'en'

  const locales = generateStaticParams()?.map((p) => p.locale) ?? [];

  const handleChange = (newLocale: string) => {
    // Remove the current locale prefix from the path
    const pathWithoutLocale = pathname.replace(`/${currentLocale}`, "") || "/";
    // Rebuild URL with new locale
    const query = searchParams.toString();
    const url = `/${newLocale}${pathWithoutLocale}${query ? `?${query}` : ""}`;
    router.replace(url);
  };

  return (
    <select
      value={currentLocale}
      onChange={(e) => handleChange(e.target.value)}
      className="px-2 py-1 border rounded"
    >
      {locales.map((locale) => (
        <option key={locale} value={locale}>
          {localeLabels[locale] ?? locale.toUpperCase()}
        </option>
      ))}
    </select>
  );
};

export default SwitchLanguage;
