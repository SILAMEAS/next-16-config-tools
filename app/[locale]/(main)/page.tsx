
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import SwitchLangauge from "@/components/SwitchLangauge";
import { PropsParams } from "@/interface/PropsParams";
export default function IndexPage({
  params,
}:PropsParams) {
  setRequestLocale(params.locale);

  const t = useTranslations("HomePage");

  return (
    <h1>
      {t("title")}
      <SwitchLangauge locale={params.locale} />
    </h1>
  );
}