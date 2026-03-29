import React from "react";
import SearchAndFilter from "./SearchAndFilter";
import { getLocale, getDictionary } from "@/lib/i18n";

export default async function HeroSection({ totalCount }: { totalCount?: number }) {
    const locale = await getLocale();
    const t = await getDictionary(locale);
    return (
        <section className="py-12 md:py-16">
            <div className="max-w-3xl mx-auto text-center space-y-8">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-nordic-dark dark:text-white leading-tight">
                    {t.home.hero_title_start}
                    <span className="relative inline-block">
                        <span className="relative z-10 font-medium">{t.home.hero_title_highlight}</span>
                        <span className="absolute bottom-2 left-0 w-full h-3 bg-mosque/20 -rotate-1 z-0"></span>
                    </span>
                    {t.home.hero_title_end}
                </h1>
                <SearchAndFilter initialCount={totalCount} />
            </div>
        </section>
    );
}
