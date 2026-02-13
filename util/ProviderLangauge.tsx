import  { ReactNode } from "react";
import SwitchLanguage from "@/components/SwitchLangauge";

export const Providerlangauge = ({
  children,
}: {
  children: ReactNode;
}) => {
  //    setRequestLocale(locale);

  //   const t = useTranslations("HomePage");

  return (
    <div>
      <SwitchLanguage />
      {children}
    </div>
  );
};
