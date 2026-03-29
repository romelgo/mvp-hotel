"use client";

import React from "react";
import { useI18n } from "../providers/I18nProvider";
import { Locale } from "@/lib/i18n";
import { setLanguage } from "@/app/actions/i18n";

export default function LanguageSelector() {
    const { locale } = useI18n();

    const changeLanguage = async (newLocale: Locale) => {
        await setLanguage(newLocale);
        window.location.reload(); // Quickest way to refresh everything with new cookie
    };

    return (
        <div className="relative group inline-block">
            <button className="flex items-center gap-1 text-sm font-medium text-nordic-dark hover:text-mosque dark:text-gray-400 dark:hover:text-white transition-colors">
                <span className="text-[18px]">
                    {locale === 'en' ? '🇺🇸' : locale === 'es' ? '🇪🇸' : '🇵🇪'}
                </span>
                <span className="uppercase">{locale}</span>
                <span className="material-icons text-[16px]">expand_more</span>
            </button>
            <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden border border-gray-100 dark:border-gray-700">
                <button 
                    onClick={() => changeLanguage("en")}
                    className={`flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-mosque/10 dark:hover:bg-white/10 transition-colors ${locale === 'en' ? 'text-mosque font-bold bg-mosque/5' : 'text-gray-700 dark:text-gray-300'}`}>
                    <span>🇺🇸</span> English
                </button>
                <button 
                    onClick={() => changeLanguage("es")}
                    className={`flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-mosque/10 dark:hover:bg-white/10 transition-colors ${locale === 'es' ? 'text-mosque font-bold bg-mosque/5' : 'text-gray-700 dark:text-gray-300'}`}>
                    <span>🇪🇸</span> Español
                </button>
                <button 
                    onClick={() => changeLanguage("qu")}
                    className={`flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-mosque/10 dark:hover:bg-white/10 transition-colors ${locale === 'qu' ? 'text-mosque font-bold bg-mosque/5' : 'text-gray-700 dark:text-gray-300'}`}>
                    <span>🇵🇪</span> Quechua
                </button>
            </div>
        </div>
    );
}
