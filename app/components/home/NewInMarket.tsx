import React from "react";
import PropertyCard from "@/app/components/ui/PropertyCard";
import PaginationControls from "@/app/components/ui/PaginationControls";
import { Property } from "@/lib/types";

type Props = {
    properties: Property[];
    currentPage: number;
    totalPages: number;
    totalCount: number;
};

export default function NewInMarket({ properties, currentPage, totalPages, totalCount }: Props) {
    return (
        <section>
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-light text-nordic-dark dark:text-white">New in Market</h2>
                    <p className="text-nordic-muted mt-1 text-sm">
                        {totalCount} fresh opportunities — page {currentPage} of {totalPages}
                    </p>
                </div>
                <div className="hidden md:flex bg-white dark:bg-white/5 p-1 rounded-lg">
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium bg-nordic-dark text-white shadow-sm">
                        All
                    </button>
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark dark:hover:text-white">
                        Buy
                    </button>
                    <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark dark:hover:text-white">
                        Rent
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
