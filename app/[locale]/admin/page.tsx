
import { useTranslations } from "next-intl";
export default function AdminPage() {
  const t = useTranslations("HomePage");
  return <h1>AdminPage : {t("title")}</h1>;
}
