"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { DefaultTranslations } from "@/lib/types";
import { Locale } from "@/lib/i18n";

type I18nContextType = {
    t: DefaultTranslations;
    locale: Locale;
};

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ 
    children, 
    dictionary, 
    locale 
}: { 
    children: ReactNode; 
    dictionary: DefaultTranslations; 
    locale: Locale; 
}) {
    return (
        <I18nContext.Provider value={{ t: dictionary, locale }}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error("useI18n must be used within an I18nProvider");
    }
    return context;
}
