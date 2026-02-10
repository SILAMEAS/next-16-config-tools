"use client";
import { generateStaticParams } from "@/util/generateStaticParams";
import React, { use, useRef } from "react";

const SwitchLangauge = ({ locale }: { locale: string }) => {
  const lange = useRef("");
  return (
    <select
      id="locale-select"
      defaultValue={locale}
      onChange={(e) => {
        lange.current = e.target.value;
        window.location.href = `/${lange.current}`;
      }}
    >
      {generateStaticParams()?.map((param) => (
        <option key={param.locale} value={param.locale}>
          {param.locale}
        </option>
      ))}
    </select>
  );
};

export default SwitchLangauge;
