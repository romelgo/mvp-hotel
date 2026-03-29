"use server";

import { cookies } from "next/headers";
import { Locale } from "@/lib/i18n";
import { redirect } from "next/navigation";

export async function setLanguage(locale: Locale) {
    const cookieStore = await cookies();
    cookieStore.set("NEXT_LOCALE", locale, { path: "/" });
}
