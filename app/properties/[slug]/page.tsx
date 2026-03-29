import React from "react";
import { notFound } from "next/navigation";
import { fetchPropertyBySlug } from "@/lib/fetchProperties";
import { Metadata } from "next";
import NavBar from "@/app/components/layout/NavBar";
import MapWrapper from "@/app/components/ui/MapWrapper";
import PropertyGallery from "@/app/components/ui/PropertyGallery";
import { getLocale, getDictionary } from "@/lib/i18n";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const resolvedParams = await params;
    const property = await fetchPropertyBySlug(resolvedParams.slug);

    if (!property) {
        return {
            title: "Property Not Found | LuxeEstate",
            description: "The requested property could not be found."
        };
    }

    return {
        title: `${property.title} | LuxeEstate`,
        description: `View details for ${property.title} located in ${property.location}. Price: ${property.price}.`,
        openGraph: {
            images: [property.images[0]],
        }
    };
}

export default async function PropertyDetailsPage({ params }: Props) {
    const resolvedParams = await params;
    const property = await fetchPropertyBySlug(resolvedParams.slug);

    if (!property) {
        return notFound();
    }

    const locale = await getLocale();
    const t = await getDictionary(locale);

    // No fallback needed anymore as we guarantee property.images has items

    return (
        <div className="bg-clear-day text-nordic min-h-screen selection:bg-mosque/20">
            <NavBar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                    {/* Left Column - Gallery */}
                    <PropertyGallery 
                        images={property.images} 
                        title={property.title} 
                        isFeatured={property.isFeatured} 
                        status={property.status} 
                    />

                    {/* Right Column - Sticky Details Card */}
                    <div className="lg:col-span-4 relative">
                        <div className="sticky top-28 space-y-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-mosque/5">
                                <div className="mb-4">
                                    <h1 className="text-4xl font-display font-light text-nordic mb-2">{property.price}</h1>
                                    <p className="text-nordic/60 font-medium flex items-center gap-1">
                                        <span className="material-icons text-mosque text-sm">location_on</span>
                                        {property.location}
                                    </p>
                                </div>
                                
                                <div className="h-px bg-slate-100 my-6"></div>
                                
                                <div className="flex items-center gap-4 mb-6">
                                    <img 
                                        src="https://ui-avatars.com/api/?name=Agent+Name&background=006655&color=fff" 
                                        alt="Agent" 
                                        className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                                    />
                                    <div>
                                        <h3 className="font-semibold text-nordic">LuxeEstate Agent</h3>
                                        <div className="flex items-center gap-1 text-xs text-mosque font-medium">
                                            <span className="material-icons text-[14px]">star</span>
                                            <span>{t.property.top_rated_agent}</span>
                                        </div>
                                    </div>
                                    <div className="ml-auto flex gap-2">
                                        <button className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors">
                                            <span className="material-icons text-sm">chat</span>
                                        </button>
                                        <button className="p-2 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white transition-colors">
                                            <span className="material-icons text-sm">call</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <button className="w-full bg-mosque hover:bg-primary-hover text-white py-4 px-6 rounded-lg font-medium transition-all shadow-lg shadow-mosque/20 flex items-center justify-center gap-2 group">
                                        <span className="material-icons text-xl group-hover:scale-110 transition-transform">calendar_today</span>
                                        {t.property.schedule_visit}
                                    </button>
                                    <button className="w-full bg-transparent border border-nordic/10 hover:border-mosque text-nordic/80 hover:text-mosque py-4 px-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                                        <span className="material-icons text-xl">mail_outline</span>
                                        {t.property.contact_agent}
                                    </button>
                                </div>
                            </div>

                            {/* Map Card */}
                            <div className="bg-white p-2 rounded-xl shadow-sm border border-mosque/5 h-64">
                                <MapWrapper address={property.location} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section - Features & Description */}
                <div className="lg:col-span-8 lg:row-start-2 -mt-8 space-y-8 max-w-4xl">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
                        <h2 className="text-lg font-semibold mb-6 text-nordic">{t.property.features_title}</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">square_foot</span>
                                <span className="text-xl font-bold text-nordic">{property.area}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">{t.property.sqm}</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">bed</span>
                                <span className="text-xl font-bold text-nordic">{property.beds}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">{t.property.bedrooms}</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">shower</span>
                                <span className="text-xl font-bold text-nordic">{property.baths}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">{t.property.bathrooms}</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">directions_car</span>
                                <span className="text-xl font-bold text-nordic">2</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">{t.property.garage}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
                        <h2 className="text-lg font-semibold mb-4 text-nordic">{t.property.about_title}</h2>
                        <div className="prose prose-slate max-w-none text-nordic/70 leading-relaxed">
                            <p className="mb-4">
                                {t.property.about_text_1}{property.location}{t.property.about_text_2}{property.beds}{t.property.about_text_3}{property.baths}{t.property.about_text_4}{property.area}{t.property.about_text_5}
                            </p>
                            <p>
                                {t.property.about_text_6}{property.status.toLowerCase()}{t.property.about_text_7}
                            </p>
                        </div>
                        <button className="mt-4 text-mosque font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                            {t.property.read_more}
                            <span className="material-icons text-sm">arrow_forward</span>
                        </button>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
                        <h2 className="text-lg font-semibold mb-6 text-nordic">{t.property.amenities_title}</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                            <div className="flex items-center gap-3 text-nordic/70">
                                <span className="material-icons text-mosque/60 text-sm">check_circle</span>
                                <span>{t.property.amenities.smart_home}</span>
                            </div>
                            <div className="flex items-center gap-3 text-nordic/70">
                                <span className="material-icons text-mosque/60 text-sm">check_circle</span>
                                <span>{t.property.amenities.pool}</span>
                            </div>
                            <div className="flex items-center gap-3 text-nordic/70">
                                <span className="material-icons text-mosque/60 text-sm">check_circle</span>
                                <span>{t.property.amenities.heating}</span>
                            </div>
                            <div className="flex items-center gap-3 text-nordic/70">
                                <span className="material-icons text-mosque/60 text-sm">check_circle</span>
                                <span>{t.property.amenities.ev}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="bg-white border-t border-slate-200 mt-12 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-sm text-nordic/50">
                        © 2026 LuxeEstate Inc. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
