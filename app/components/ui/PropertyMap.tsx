"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default marker icons in Next.js
const icon = typeof window !== "undefined" ? L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
}) : null;

interface PropertyMapProps {
    address: string;
    latitude?: number | null;
    longitude?: number | null;
}

export default function PropertyMap({ address, latitude, longitude }: PropertyMapProps) {
    // Defaulting to a fixed coordinate for MVP if we don't have lat/lng.
    const hasCoordinates = latitude != null && longitude != null;
    const coords: [number, number] = hasCoordinates ? [latitude as number, longitude as number] : [37.4419, -122.1430];

    return (
        <div className="w-full h-full min-h-[300px] rounded-lg overflow-hidden relative z-0">
             <MapContainer key={`${coords[0]}-${coords[1]}`} center={coords} zoom={hasCoordinates ? 15 : 13} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {icon && (
                    <Marker position={coords} icon={icon}>
                        <Popup>{address}</Popup>
                    </Marker>
                )}
            </MapContainer>
        </div>
    );
}
