"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useI18n } from "../providers/I18nProvider";

export default function SearchAndFilter({ initialCount = 0 }: { initialCount?: number }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { t } = useI18n();

    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // States
    const [query, setQuery] = useState(searchParams.get("q") || "");
    const [beds, setBeds] = useState(parseInt(searchParams.get("beds") || "0", 10));
    const [baths, setBaths] = useState(parseInt(searchParams.get("baths") || "0", 10));
    const [propertyType, setPropertyType] = useState(searchParams.get("type") || "All");

    const handleSearch = (newType?: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (query) params.set("q", query); else params.delete("q");
        // Maintain beds/baths if any
        if (beds > 0) params.set("beds", beds.toString()); else params.delete("beds");
        if (baths > 0) params.set("baths", baths.toString()); else params.delete("baths");
        
        const typeToApply = typeof newType === 'string' ? newType : propertyType;
        if (typeToApply && typeToApply !== 'All') params.set("type", typeToApply); 
        else params.delete("type");

        router.push(`/?${params.toString()}`, { scroll: false });
    };

    const applyFilters = () => {
        handleSearch(); // Applies all state params
        setIsModalOpen(false);
    };

    const clearFilters = () => {
        setQuery("");
        setBeds(0);
        setBaths(0);
        setPropertyType("All");
        router.push(`/`, { scroll: false });
        setIsModalOpen(false);
    };

    return (
        <div className="w-full">
            {/* Main Search Bar - Keeping the HeroSection styling */}
            <div className="relative group max-w-2xl mx-auto">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="material-icons text-nordic-muted text-2xl group-focus-within:text-mosque transition-colors">
                        search
                    </span>
                </div>
                <input
                    className="block w-full pl-12 pr-32 py-4 rounded-xl border-none bg-white dark:bg-white/5 text-nordic-dark dark:text-white shadow-soft placeholder:text-nordic-muted/60 focus:ring-2 focus:ring-mosque focus:bg-white dark:focus:bg-white/10 transition-all text-lg"
                    placeholder={t.search.placeholder}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button 
                    onClick={() => handleSearch()}
                    className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20">
                    {t.search.search_btn}
                </button>
            </div>

            {/* Pills and Filter Button */}
            <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-6 px-4 -mx-4">
                {['All', 'House', 'Apartment', 'Villa', 'Penthouse'].map((t) => (
                    <button 
                        key={t}
                        onClick={() => {
                            setPropertyType(t);
                            handleSearch(t);
                        }}
                        className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-transform hover:-translate-y-0.5 ${
                            propertyType === t 
                            ? "bg-nordic-dark text-white shadow-lg shadow-nordic-dark/10" 
                            : "bg-white dark:bg-white/5 border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 hover:bg-mosque/5"
                        }`}>
                        {t}
                    </button>
                ))}
                <div className="w-px h-6 bg-nordic-dark/10 mx-2"></div>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="whitespace-nowrap flex items-center gap-1 px-4 py-2 rounded-full text-nordic-dark dark:text-gray-200 font-medium text-sm hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                    <span className="material-icons text-base">tune</span> {t.search.filters}
                </button>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Modal Overlay */}
                    <div 
                        className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" 
                        onClick={() => setIsModalOpen(false)}
                    ></div>
                    
                    {/* Main Modal Container */}
                    <div className="relative z-20 w-full max-w-2xl bg-white dark:bg-gray-900 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] font-['Inter']">
                        {/* Header */}
                        <header className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900 sticky top-0 z-30">
                            <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">Filters</h1>
                            <button 
                                onClick={() => setIsModalOpen(false)}
                                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 dark:text-gray-400">
                                <span className="material-icons">close</span>
                            </button>
                        </header>

                        {/* Scrollable Content */}
                        <div className="flex-1 overflow-y-auto no-scrollbar p-8 space-y-10 text-gray-800 dark:text-gray-100 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                            
                            {/* Section 1: Location */}
                            <section>
                                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Location</label>
                                <div className="relative group">
                                    <span className="material-icons absolute left-4 top-3.5 text-gray-400 group-focus-within:text-[#006611] transition-colors">location_on</span>
                                    <input 
                                        className="w-full pl-12 pr-4 py-3 bg-[#f5f8f6] dark:bg-gray-800 border-0 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-[#006611] focus:bg-white dark:focus:bg-gray-800 transition-all shadow-sm" 
                                        placeholder="City, neighborhood, or address" 
                                        type="text" 
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                    />
                                </div>
                            </section>

                            {/* Section 2: Price Range */}
                            <section>
                                <div className="flex justify-between items-end mb-4">
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price Range</label>
                                    <span className="text-sm font-medium text-[#006611]">$1.2M – $4.5M</span>
                                </div>
                                <div className="relative h-12 flex items-center mb-6 px-2">
                                    <div className="absolute w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#006611] w-1/3 ml-[20%]"></div>
                                    </div>
                                    <div className="absolute left-[20%] w-6 h-6 bg-white border-2 border-[#006611] rounded-full shadow-md cursor-pointer hover:scale-110 transition-transform -ml-3 z-10"></div>
                                    <div className="absolute left-[53%] w-6 h-6 bg-white border-2 border-[#006611] rounded-full shadow-md cursor-pointer hover:scale-110 transition-transform -ml-3 z-10"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-[#f5f8f6] dark:bg-gray-800 p-3 rounded-lg border border-transparent focus-within:border-[#006611]/30 transition-colors">
                                        <label className="block text-[10px] text-gray-500 uppercase font-medium mb-1">Min Price</label>
                                        <div className="flex items-center">
                                            <span className="text-gray-400 mr-1">$</span>
                                            <input readOnly className="w-full bg-transparent border-0 p-0 text-gray-900 dark:text-white font-medium focus:ring-0 text-sm" type="text" value="1,200,000"/>
                                        </div>
                                    </div>
                                    <div className="bg-[#f5f8f6] dark:bg-gray-800 p-3 rounded-lg border border-transparent focus-within:border-[#006611]/30 transition-colors">
                                        <label className="block text-[10px] text-gray-500 uppercase font-medium mb-1">Max Price</label>
                                        <div className="flex items-center">
                                            <span className="text-gray-400 mr-1">$</span>
                                            <input readOnly className="w-full bg-transparent border-0 p-0 text-gray-900 dark:text-white font-medium focus:ring-0 text-sm" type="text" value="4,500,000"/>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Section 3: Property Details */}
                            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Property Type</label>
                                    <div className="relative">
                                        <select 
                                            value={propertyType}
                                            onChange={(e) => setPropertyType(e.target.value)}
                                            className="w-full bg-[#f5f8f6] dark:bg-gray-800 border-0 rounded-lg py-3 pl-4 pr-10 text-gray-900 dark:text-white appearance-none focus:ring-2 focus:ring-[#006611] cursor-pointer">
                                            <option value="All">Any Type</option>
                                            <option value="House">House</option>
                                            <option value="Apartment">Apartment</option>
                                            <option value="Condo">Condo</option>
                                            <option value="Townhouse">Townhouse</option>
                                            <option value="Villa">Villa</option>
                                            <option value="Penthouse">Penthouse</option>
                                        </select>
                                        <span className="material-icons absolute right-3 top-3 text-gray-400 pointer-events-none">expand_more</span>
                                    </div>
                                </div>
                                
                                <div className="space-y-4">
                                    {/* Beds */}
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Bedrooms</span>
                                        <div className="flex items-center space-x-3 bg-[#f5f8f6] dark:bg-gray-800 rounded-full p-1">
                                            <button 
                                                onClick={() => setBeds(Math.max(0, beds - 1))}
                                                className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-sm flex items-center justify-center text-gray-500 hover:text-[#006611] disabled:opacity-50 transition-colors">
                                                <span className="material-icons text-base">remove</span>
                                            </button>
                                            <span className="text-sm font-semibold w-4 text-center">{beds > 0 ? `${beds}+` : 'Any'}</span>
                                            <button 
                                                onClick={() => setBeds(beds + 1)}
                                                className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-sm flex items-center justify-center text-[#006611] hover:bg-[#006611] hover:text-white transition-colors">
                                                <span className="material-icons text-base">add</span>
                                            </button>
                                        </div>
                                    </div>
                                    {/* Baths */}
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Bathrooms</span>
                                        <div className="flex items-center space-x-3 bg-[#f5f8f6] dark:bg-gray-800 rounded-full p-1">
                                            <button 
                                                onClick={() => setBaths(Math.max(0, baths - 1))}
                                                className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-sm flex items-center justify-center text-gray-500 hover:text-[#006611] transition-colors">
                                                <span className="material-icons text-base">remove</span>
                                            </button>
                                            <span className="text-sm font-semibold w-4 text-center">{baths > 0 ? `${baths}+` : 'Any'}</span>
                                            <button 
                                                onClick={() => setBaths(baths + 1)}
                                                className="w-8 h-8 rounded-full bg-white dark:bg-gray-700 shadow-sm flex items-center justify-center text-[#006611] hover:bg-[#006611] hover:text-white transition-colors">
                                                <span className="material-icons text-base">add</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Section 4: Amenities */}
                            <section>
                                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Amenities & Features</label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    <label className="cursor-pointer group relative">
                                        <input defaultChecked className="peer sr-only" type="checkbox"/>
                                        <div className="h-full px-4 py-3 rounded-lg border border-[#006611] bg-[#006611]/5 dark:bg-[#006611]/20 text-[#006611] dark:text-[#006611] font-medium text-sm flex items-center justify-center gap-2 transition-all peer-checked:bg-[#006611]/10 peer-checked:border-[#006611] peer-checked:text-[#006611] hover:bg-[#006611]/10">
                                            <span className="material-icons text-lg">pool</span> Swimming Pool
                                        </div>
                                        <div className="absolute top-2 right-2 w-2 h-2 bg-[#006611] rounded-full opacity-100 transition-opacity"></div>
                                    </label>
                                    <label className="cursor-pointer group">
                                        <input className="peer sr-only" type="checkbox"/>
                                        <div className="h-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm flex items-center justify-center gap-2 transition-all hover:border-gray-300 dark:hover:border-gray-600 peer-checked:border-[#006611] peer-checked:bg-[#006611]/5 peer-checked:text-[#006611]">
                                            <span className="material-icons text-lg text-gray-400 group-hover:text-gray-500 peer-checked:text-[#006611]">fitness_center</span> Gym
                                        </div>
                                    </label>
                                    <label className="cursor-pointer group">
                                        <input className="peer sr-only" type="checkbox"/>
                                        <div className="h-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm flex items-center justify-center gap-2 transition-all hover:border-gray-300 dark:hover:border-gray-600 peer-checked:border-[#006611] peer-checked:bg-[#006611]/5 peer-checked:text-[#006611]">
                                            <span className="material-icons text-lg text-gray-400 group-hover:text-gray-500 peer-checked:text-[#006611]">local_parking</span> Parking
                                        </div>
                                    </label>
                                    <label className="cursor-pointer group">
                                        <input className="peer sr-only" type="checkbox"/>
                                        <div className="h-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm flex items-center justify-center gap-2 transition-all hover:border-gray-300 dark:hover:border-gray-600 peer-checked:border-[#006611] peer-checked:bg-[#006611]/5 peer-checked:text-[#006611]">
                                            <span className="material-icons text-lg text-gray-400 group-hover:text-gray-500 peer-checked:text-[#006611]">ac_unit</span> Air Conditioning
                                        </div>
                                    </label>
                                    <label className="cursor-pointer group relative">
                                        <input defaultChecked className="peer sr-only" type="checkbox"/>
                                        <div className="h-full px-4 py-3 rounded-lg border border-[#006611] bg-[#006611]/5 dark:bg-[#006611]/20 text-[#006611] dark:text-[#006611] font-medium text-sm flex items-center justify-center gap-2 transition-all peer-checked:bg-[#006611]/10 peer-checked:border-[#006611] peer-checked:text-[#006611] hover:bg-[#006611]/10">
                                            <span className="material-icons text-lg">wifi</span> High-speed Wifi
                                        </div>
                                        <div className="absolute top-2 right-2 w-2 h-2 bg-[#006611] rounded-full opacity-100 transition-opacity"></div>
                                    </label>
                                    <label className="cursor-pointer group">
                                        <input className="peer sr-only" type="checkbox"/>
                                        <div className="h-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-sm flex items-center justify-center gap-2 transition-all hover:border-gray-300 dark:hover:border-gray-600 peer-checked:border-[#006611] peer-checked:bg-[#006611]/5 peer-checked:text-[#006611]">
                                            <span className="material-icons text-lg text-gray-400 group-hover:text-gray-500 peer-checked:text-[#006611]">deck</span> Patio / Terrace
                                        </div>
                                    </label>
                                </div>
                            </section>

                        </div>

                        {/* Footer */}
                        <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-8 py-6 sticky bottom-0 z-30 flex items-center justify-between">
                            <button 
                                onClick={clearFilters}
                                className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors underline decoration-gray-300 underline-offset-4">
                                Clear all filters
                            </button>
                            <button 
                                onClick={applyFilters}
                                className="bg-[#006611] hover:bg-[#006611]/90 text-white px-8 py-3 rounded-lg font-medium shadow-lg shadow-[#006611]/30 transition-all hover:shadow-[#006611]/40 flex items-center gap-2 transform active:scale-95">
                                Show {initialCount > 0 ? initialCount : 'All'} Homes
                                <span className="material-icons text-sm">arrow_forward</span>
                            </button>
                        </footer>
                    </div>
                </div>
            )}
        </div>
    );
}
