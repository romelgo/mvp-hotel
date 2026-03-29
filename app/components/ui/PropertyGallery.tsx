"use client";

import React, { useState } from "react";
import { useI18n } from "../providers/I18nProvider";

type Props = {
    images: string[];
    title: string;
    isFeatured: boolean;
    status: string;
};

export default function PropertyGallery({ images, title, isFeatured, status }: Props) {
    const [mainImage, setMainImage] = useState(images[0]);
    const [activeIndex, setActiveIndex] = useState(0);
    const { t } = useI18n();

    return (
        <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm group bg-black">
                <img 
                    src={mainImage} 
                    alt={title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                    {isFeatured && (
                        <span className="bg-mosque text-white text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">{t.property.featured_badge}</span>
                    )}
                    <span className="bg-white/90 backdrop-blur text-nordic text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">{status}</span>
                </div>
                <button className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-nordic px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2">
                    <span className="material-icons text-sm">grid_view</span>
                    {t.property.view_all_photos}
                </button>
            </div>

            {/* Thumbnail Carousel */}
            {images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 snap-x">
                    {images.map((img, idx) => (
                        <div 
                            key={idx} 
                            onClick={() => {
                                setMainImage(img);
                                setActiveIndex(idx);
                            }}
                            className={`flex-none w-48 aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-all snap-start ${activeIndex === idx ? 'ring-2 ring-mosque ring-offset-2 ring-offset-clear-day opacity-100' : 'opacity-60 hover:opacity-100'}`}>
                            <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
