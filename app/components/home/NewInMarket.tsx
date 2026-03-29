import React from "react";
import PropertyCard from "@/app/components/ui/PropertyCard";
import PaginationControls from "@/app/components/ui/PaginationControls";
import { Property } from "@/lib/types";
import { getLocale, getDictionary } from "@/lib/i18n";

type Props = {
    properties: Property[];
    currentPage: number;
    totalPages: number;
    totalCount: number;
};

export default async function NewInMarket({ properties, currentPage, totalPages, totalCount }: Props) {
    const locale = await getLocale();
    const t = await getDictionary(locale);

    return (
        <section>
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-light text-nordic-dark dark:text-white">{t.home.new_market_title}</h2>
                    <p className="text-nordic-muted mt-1 text-sm">
                        {totalCount}{t.home.new_market_subtitle_1}{currentPage}{t.home.new_market_subtitle_2}{totalPages}
                    </p>
                </div>
                <div className="hidden md:flex bg-white dark:bg-white/5 p-1 rounded-lg">
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium bg-nordic-dark text-white shadow-sm">
                        {t.home.all}
                    </button>
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark dark:hover:text-white">
                        {t.home.buy}
                    </button>
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark dark:hover:text-white">
                        {t.home.rent}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {properties.map((property) => (
                    <PropertyCard
                        key={property.id}
                        property={property}
                        variant="standard"
                    />
                ))}
            </div>

            <PaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
                basePath="/"
            />
        </section>
    );
}
