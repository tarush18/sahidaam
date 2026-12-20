import { enMessages, type Messages } from "./en";
import { hiMessages } from "./hi";
import type { Locale } from "@/types";

export const messagesByLocale: Record<Locale, Messages> = {
  en: enMessages,
  hi: hiMessages,
};
