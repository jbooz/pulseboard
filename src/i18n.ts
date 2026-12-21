import fs from "node:fs";
import path from "node:path";

function loadLocale(fileName: string): Record<string, string> {
  const candidates = [
    path.resolve(__dirname, "../../locales", fileName),
    path.resolve(process.cwd(), "locales", fileName),
  ];
  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) {
    throw new Error(`Missing locale file: ${fileName}`);
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as Record<string, string>;
}

const catalogs: Record<string, Record<string, string>> = {
  en: loadLocale("en.json"),
  es: loadLocale("es.json"),
};

export function t(lang: string | undefined, key: string): string {
  const locale = lang && catalogs[lang] ? lang : "en";
  return catalogs[locale][key] ?? catalogs.en[key] ?? key;
}