import { setRequestLocale, getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Providerlangauge } from "@/util/ProviderLangauge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import ReduxProvider from "@/components/ReduxProvider";
import { Toaster } from "@/components/ui/sonner";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // 🔥 THIS WAS MISSING
  const messages = await getMessages({ locale });

  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col font-sans">
        <NextIntlClientProvider messages={messages}>
          <ReduxProvider>
            <Providerlangauge>
              <div className="flex-1 flex flex-col">
                <Header />
                <main className="flex-1 container py-6">{children}</main>
                <Footer />
              </div>
            </Providerlangauge>
            <Toaster />
          </ReduxProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
