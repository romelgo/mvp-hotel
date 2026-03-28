import React from "react";
import { notFound } from "next/navigation";
import { fetchPropertyBySlug } from "@/lib/fetchProperties";
import { Metadata } from "next";
import NavBar from "@/app/components/layout/NavBar";
import MapWrapper from "@/app/components/ui/MapWrapper";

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
            images: [property.imageUrl],
        }
    };
}

export default async function PropertyDetailsPage({ params }: Props) {
    const resolvedParams = await params;
    const property = await fetchPropertyBySlug(resolvedParams.slug);

    if (!property) {
        return notFound();
    }

    // Determine the array of images to show (fallback to single imageUrl if images array is empty)
    const galleryImages = (property.images && property.images.length > 0) 
        ? property.images 
        : [property.imageUrl];

    return (
        <div className="bg-clear-day text-nordic min-h-screen selection:bg-mosque/20">
            <NavBar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
                    {/* Left Column - Gallery */}
                    <div className="lg:col-span-8 space-y-4">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm group bg-black">
                            <img 
                                src={galleryImages[0]} 
                                alt={property.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                            />
                            <div className="absolute top-4 left-4 flex gap-2">
                                {property.isFeatured && (
                                    <span className="bg-mosque text-white text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">Featured</span>
                                )}
                                <span className="bg-white/90 backdrop-blur text-nordic text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">{property.status}</span>
                            </div>
                            <button className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-nordic px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2">
                                <span className="material-icons text-sm">grid_view</span>
                                View All Photos
                            </button>
                        </div>

                        {/* Thumbnail Carousel */}
                        {galleryImages.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 snap-x">
                                {galleryImages.map((img, idx) => (
                                    <div key={idx} className={`flex-none w-48 aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-opacity snap-start ${idx === 0 ? 'ring-2 ring-mosque ring-offset-2 ring-offset-clear-day' : 'opacity-70 hover:opacity-100'}`}>
                                        <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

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
                                            <span>Top Rated Agent</span>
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
                                        Schedule Visit
                                    </button>
                                    <button className="w-full bg-transparent border border-nordic/10 hover:border-mosque text-nordic/80 hover:text-mosque py-4 px-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                                        <span className="material-icons text-xl">mail_outline</span>
                                        Contact Agent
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
                        <h2 className="text-lg font-semibold mb-6 text-nordic">Property Features</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">square_foot</span>
                                <span className="text-xl font-bold text-nordic">{property.area}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">Square Meters</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">bed</span>
                                <span className="text-xl font-bold text-nordic">{property.beds}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">Bedrooms</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">shower</span>
                                <span className="text-xl font-bold text-nordic">{property.baths}</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">Bathrooms</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 rounded-lg border border-mosque/10">
                                <span className="material-icons text-mosque text-2xl mb-2">directions_car</span>
                                <span className="text-xl font-bold text-nordic">2</span>
                                <span className="text-xs uppercase tracking-wider text-nordic/50">Garage</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
                        <h2 className="text-lg font-semibold mb-4 text-nordic">About this home</h2>
                        <div className="prose prose-slate max-w-none text-nordic/70 leading-relaxed">
                            <p className="mb-4">
                                Experience modern living in this stunning property located at {property.location}. Featuring {property.beds} spacious bedrooms and {property.baths} bathrooms, this {property.area}m² home offers an exceptional blend of comfort and style.
                            </p>
                            <p>
                                The open-concept design is perfect for both entertaining and everyday living. With premium finishes throughout and a prime location, this {property.status.toLowerCase()} listing won't last long. Contact us today to schedule a viewing.
                            </p>
                        </div>
                        <button className="mt-4 text-mosque font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                            Read more
                            <span className="material-icons text-sm">arrow_forward</span>
                        </button>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-mosque/5">
                        <h2 className="text-lg font-semibold mb-6 text-nordic">Amenities</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                            <div className="flex items-center gap-3 text-nordic/70">
                                <span className="material-icons text-mosque/60 text-sm">check_circle</span>
                                <span>Smart Home System</span>
                            </div>
                            <div className="flex items-center gap-3 text-nordic/70">
                                <span className="material-icons text-mosque/60 text-sm">check_circle</span>
                                <span>Swimming Pool</span>
                            </div>
                            <div className="flex items-center gap-3 text-nordic/70">
                                <span className="material-icons text-mosque/60 text-sm">check_circle</span>
                                <span>Central Heating & Cooling</span>
                            </div>
                            <div className="flex items-center gap-3 text-nordic/70">
                                <span className="material-icons text-mosque/60 text-sm">check_circle</span>
                                <span>Electric Vehicle Charging</span>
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
