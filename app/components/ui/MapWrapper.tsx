"use client";

import dynamic from "next/dynamic";

const DynamicMap = dynamic(() => import("./PropertyMap"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full min-h-[300px] bg-slate-100 animate-pulse rounded-lg flex items-center justify-center">
            <span className="material-icons text-mosque">map</span>
        </div>
    )
});

export default function MapWrapper({ address, latitude, longitude }: { address: string, latitude?: number | null, longitude?: number | null }) {
    return <DynamicMap address={address} latitude={latitude} longitude={longitude} />;
}
