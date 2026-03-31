"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createProperty, updateProperty } from "@/app/admin/properties/actions";
import MapWrapper from "@/app/components/ui/MapWrapper";

interface Property {
  id?: string;
  title?: string;
  price?: string | number;
  status?: string;
  type?: string;
  description?: string;
  location?: string;
  latitude?: number | null;
  longitude?: number | null;
  area?: number;
  year_built?: number | null;
  beds?: number;
  baths?: number;
  parking?: number;
  amenities?: string[];
  is_featured?: boolean;
  images?: string[];
}

interface PropertyFormProps {
  mode: "create" | "edit";
  property?: Property;
}

const AMENITIES_LIST = [
  "Swimming Pool",
  "Garden",
  "Air Conditioning",
  "Smart Home",
  "Gym",
  "Security System",
  "Elevator",
  "Balcony",
];

const STATUS_OPTIONS = [
  { value: "FOR SALE", label: "For Sale" },
  { value: "FOR RENT", label: "For Rent" },
  { value: "Exclusive", label: "Exclusive" },
  { value: "New Arrival", label: "New Arrival" },
];

const TYPE_OPTIONS = [
  { value: "apartment", label: "Apartment" },
  { value: "house", label: "House" },
  { value: "villa", label: "Villa" },
  { value: "commercial", label: "Commercial" },
  { value: "land", label: "Land" },
];

export function PropertyForm({ mode, property }: PropertyFormProps) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [beds, setBeds] = useState(property?.beds ?? 1);
  const [baths, setBaths] = useState(property?.baths ?? 1);
  const [parking, setParking] = useState(property?.parking ?? 0);
  const [description, setDescription] = useState(property?.description ?? "");
  const [existingImages, setExistingImages] = useState<string[]>(property?.images ?? []);
  const [newImagePreviews, setNewImagePreviews] = useState<{ file: File; preview: string }[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(property?.amenities ?? []);
  const [lat, setLat] = useState<number | null>(property?.latitude ?? null);
  const [lng, setLng] = useState<number | null>(property?.longitude ?? null);
  const [locationValue, setLocationValue] = useState(property?.location ?? "");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const isEdit = mode === "edit";
  const title = isEdit ? "Edit Property" : "Add New Property";
  const breadcrumb = isEdit ? "Edit" : "Add New";

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const previews = files.map((f) => ({
      file: f,
      preview: URL.createObjectURL(f),
    }));
    setNewImagePreviews((prev) => [...prev, ...previews]);
  }, []);

  const removeExistingImage = (idx: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const removeNewImage = (idx: number) => {
    setNewImagePreviews((prev) => {
      URL.revokeObjectURL(prev[idx].preview);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    const formData = new FormData(e.currentTarget);

    // Sync controlled values into formData
    formData.set("beds", String(beds));
    formData.set("baths", String(baths));
    formData.set("parking", String(parking));
    formData.set("description", description);
    formData.delete("amenities");
    selectedAmenities.forEach((a) => formData.append("amenities", a));

    // Attach new image files
    formData.delete("images");
    newImagePreviews.forEach(({ file }) => formData.append("images", file));

    // Existing images (JSON serialized)
    formData.set("existing_images", JSON.stringify(existingImages));

    try {
      if (isEdit && property?.id) {
        await updateProperty(property.id, formData);
      } else {
        await createProperty(formData);
      }
    } catch {
      setIsPending(false);
    }
  };

  const allImagePreviews = [
    ...existingImages.map((url) => ({ type: "existing" as const, src: url })),
    ...newImagePreviews.map(({ preview }) => ({ type: "new" as const, src: preview })),
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-8">
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex">
            <ol className="flex items-center space-x-2 text-sm text-gray-500 font-medium font-sf-pro">
              <li>
                <a
                  href="/admin/properties"
                  className="hover:text-mosque transition-colors"
                  style={{ color: "inherit" }}
                >
                  Properties
                </a>
              </li>
              <li>
                <span className="material-icons text-xs text-gray-400">chevron_right</span>
              </li>
              <li aria-current="page" className="text-nordic font-semibold">
                {breadcrumb}
              </li>
            </ol>
          </nav>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#19322F] tracking-tight mb-2">
              {title}
            </h1>
            <p className="text-base text-gray-500 max-w-2xl font-normal font-sf-pro">
              {isEdit
                ? "Update the listing details below."
                : "Fill in the details below to create a new listing. Fields marked with * are mandatory."}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => router.push("/admin/properties")}
            className="px-5 py-2.5 rounded-lg border border-gray-300 bg-white text-[#19322F] hover:bg-gray-50 transition-colors font-medium font-sf-pro text-sm"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="property-form"
            disabled={isPending}
            className="px-5 py-2.5 rounded-lg bg-[#006655] hover:bg-[#19322F] text-white font-medium shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 font-sf-pro text-sm disabled:opacity-60"
          >
            <span className="material-icons text-sm">save</span>
            {isPending ? "Saving..." : isEdit ? "Update Property" : "Save Property"}
          </button>
        </div>
      </header>

      {/* Form */}
      <form
        id="property-form"
        ref={formRef}
        onSubmit={handleSubmit}
        className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start"
      >
        {/* Left column */}
        <div className="xl:col-span-8 space-y-8">
          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-[#D9ECC8]/30 flex items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                <span className="material-icons text-lg">info</span>
              </div>
              <h2 className="text-xl font-bold text-[#19322F]">Basic Information</h2>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf-pro" htmlFor="title">
                  Property Title <span className="text-red-500">*</span>
                </label>
                <input
                  className="w-full text-base px-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all font-sf-pro outline-none"
                  id="title"
                  name="title"
                  placeholder="e.g. Modern Penthouse with Ocean View"
                  type="text"
                  required
                  defaultValue={property?.title ?? ""}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf-pro" htmlFor="price">
                    Price <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-sf-pro text-sm">$</span>
                    <input
                      className="w-full pl-7 pr-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-base font-medium font-sf-pro outline-none"
                      id="price"
                      name="price"
                      placeholder="0.00"
                      type="number"
                      required
                      defaultValue={property?.price ?? ""}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf-pro" htmlFor="status">
                    Status
                  </label>
                  <select
                    className="w-full px-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-base font-sf-pro cursor-pointer outline-none"
                    id="status"
                    name="status"
                    defaultValue={property?.status ?? "FOR SALE"}
                  >
                    {STATUS_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf-pro" htmlFor="type">
                    Property Type
                  </label>
                  <select
                    className="w-full px-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-base font-sf-pro cursor-pointer outline-none"
                    id="type"
                    name="type"
                    defaultValue={property?.type ?? "apartment"}
                  >
                    {TYPE_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              {/* Is Featured */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="is_featured"
                  name="is_featured"
                  className="w-4 h-4 text-[#006655] border-gray-300 rounded focus:ring-[#006655]"
                  defaultChecked={property?.is_featured ?? false}
                />
                <label htmlFor="is_featured" className="text-sm font-medium text-[#19322F] font-sf-pro cursor-pointer">
                  Mark as Featured Property
                </label>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-[#D9ECC8]/30 flex items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                <span className="material-icons text-lg">description</span>
              </div>
              <h2 className="text-xl font-bold text-[#19322F]">Description</h2>
            </div>
            <div className="p-8">
              <textarea
                className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-base font-sf-pro leading-relaxed resize-y min-h-[200px] outline-none"
                id="description"
                name="description"
                placeholder="Describe the property features, neighborhood, and unique selling points..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={2000}
              />
              <div className="mt-2 text-right text-xs text-gray-400 font-sf-pro">
                {description.length} / 2000 characters
              </div>
            </div>
          </div>

          {/* Gallery */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-[#D9ECC8]/30 flex justify-between items-center bg-gradient-to-r from-[#D9ECC8]/10 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                  <span className="material-icons text-lg">image</span>
                </div>
                <h2 className="text-xl font-bold text-[#19322F]">Gallery</h2>
              </div>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded font-sf-pro">
                JPG, PNG, WEBP — max 5MB each
              </span>
            </div>
            <div className="p-8">
              {/* Drop zone */}
              <div
                className="relative border-2 border-dashed border-gray-300 rounded-xl bg-gray-50/50 p-10 text-center hover:bg-[#D9ECC8]/10 hover:border-[#006655]/40 transition-colors cursor-pointer group"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  className="hidden"
                  multiple
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                />
                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-[#006655] group-hover:scale-110 transition-transform duration-300">
                    <span className="material-icons text-2xl">cloud_upload</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-medium text-[#19322F] font-sf-pro">Click or drag images here</p>
                    <p className="text-xs text-gray-400 font-sf-pro">Max file size 5MB per image</p>
                  </div>
                </div>
              </div>

              {/* Image grid */}
              {allImagePreviews.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                  {allImagePreviews.map((img, idx) => {
                    const isFirst = idx === 0;
                    return (
                      <div key={img.src + idx} className="aspect-square rounded-lg overflow-hidden relative group shadow-sm">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={`Property image ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-[#19322F]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                          <button
                            type="button"
                            onClick={() => {
                              if (img.type === "existing") {
                                removeExistingImage(existingImages.indexOf(img.src));
                              } else {
                                removeNewImage(newImagePreviews.findIndex((p) => p.preview === img.src));
                              }
                            }}
                            className="w-8 h-8 rounded-full bg-white text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors"
                          >
                            <span className="material-icons text-sm">delete</span>
                          </button>
                        </div>
                        {isFirst && (
                          <span className="absolute top-2 left-2 bg-[#006655] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm font-sf-pro uppercase tracking-wider">
                            Main
                          </span>
                        )}
                      </div>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-square rounded-lg border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:text-[#006655] hover:border-[#006655] hover:bg-[#D9ECC8]/20 transition-all group"
                  >
                    <span className="material-icons group-hover:scale-110 transition-transform">add</span>
                    <span className="text-xs mt-1 font-medium font-sf-pro">Add More</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="xl:col-span-4 space-y-8">
          {/* Location */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-[#D9ECC8]/30 flex items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                <span className="material-icons text-lg">place</span>
              </div>
              <h2 className="text-lg font-bold text-[#19322F]">Location</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf-pro" htmlFor="location">
                  Address
                </label>
                <input
                  className="w-full px-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-sm font-sf-pro outline-none"
                  id="location"
                  name="location"
                  placeholder="Street Address, City, Zip"
                  type="text"
                  value={locationValue}
                  onChange={(e) => setLocationValue(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5 font-sf-pro" htmlFor="latitude">
                    Latitude
                  </label>
                  <input
                    className="w-full px-3 py-2 rounded-md border border-gray-200 bg-gray-50 text-[#19322F] placeholder-gray-400 focus:bg-white focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-sm font-sf-pro outline-none"
                    id="latitude"
                    name="latitude"
                    placeholder="-90 to 90"
                    type="number"
                    step="any"
                    min="-90"
                    max="90"
                    value={lat ?? ""}
                    onChange={(e) => setLat(e.target.value ? parseFloat(e.target.value) : null)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5 font-sf-pro" htmlFor="longitude">
                    Longitude
                  </label>
                  <input
                    className="w-full px-3 py-2 rounded-md border border-gray-200 bg-gray-50 text-[#19322F] placeholder-gray-400 focus:bg-white focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-sm font-sf-pro outline-none"
                    id="longitude"
                    name="longitude"
                    placeholder="-180 to 180"
                    type="number"
                    step="any"
                    min="-180"
                    max="180"
                    value={lng ?? ""}
                    onChange={(e) => setLng(e.target.value ? parseFloat(e.target.value) : null)}
                  />
                </div>
              </div>
              <p className="text-xs text-gray-400 font-sf-pro -mt-1">
                <span className="material-icons text-xs align-middle mr-0.5">info</span>
                Opcional — usada para mostrar el mapa en la ficha del inmueble
              </p>
              {lat !== null && lng !== null && !isNaN(lat) && !isNaN(lng) && (
                <div className="h-64 mt-4 rounded-lg overflow-hidden border border-gray-200 shadow-inner z-0 relative">
                  <MapWrapper address={locationValue || "Property Location"} latitude={lat} longitude={lng} />
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
            <div className="px-6 py-4 border-b border-[#D9ECC8]/30 flex items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                <span className="material-icons text-lg">straighten</span>
              </div>
              <h2 className="text-lg font-bold text-[#19322F]">Details</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="area">
                    Area (m²)
                  </label>
                  <input
                    className="w-full px-3 py-2 rounded border border-gray-200 bg-gray-50 text-[#19322F] focus:bg-white focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all font-sf-pro text-sm outline-none"
                    id="area"
                    name="area"
                    placeholder="0"
                    type="number"
                    defaultValue={property?.area ?? ""}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="year_built">
                    Year Built
                  </label>
                  <input
                    className="w-full px-3 py-2 rounded border border-gray-200 bg-gray-50 text-[#19322F] focus:bg-white focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all font-sf-pro text-sm outline-none"
                    id="year_built"
                    name="year_built"
                    placeholder="YYYY"
                    type="number"
                    defaultValue={property?.year_built ?? ""}
                  />
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* Stepper controls */}
              <div className="space-y-4">
                {[
                  { label: "Bedrooms", icon: "bed", value: beds, set: setBeds },
                  { label: "Bathrooms", icon: "shower", value: baths, set: setBaths },
                  { label: "Parking", icon: "directions_car", value: parking, set: setParking },
                ].map(({ label, icon, value, set }) => (
                  <div key={label} className="flex items-center justify-between">
                    <label className="text-sm font-medium text-[#19322F] font-sf-pro flex items-center gap-2">
                      <span className="material-icons text-gray-400 text-sm">{icon}</span>
                      {label}
                    </label>
                    <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
                      <button
                        type="button"
                        onClick={() => set((v) => Math.max(0, v - 1))}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-r border-gray-100"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-[#19322F] text-sm font-medium font-sf-pro">
                        {value}
                      </span>
                      <button
                        type="button"
                        onClick={() => set((v) => v + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-l border-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <hr className="border-gray-100" />

              {/* Amenities */}
              <div>
                <h3 className="text-xs font-bold text-gray-500 mb-3 font-sf-pro uppercase tracking-wider">
                  Amenities
                </h3>
                <div className="space-y-2">
                  {AMENITIES_LIST.map((amenity) => (
                    <label key={amenity} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-[#006655] border-gray-300 rounded focus:ring-[#006655]"
                        checked={selectedAmenities.includes(amenity)}
                        onChange={() => toggleAmenity(amenity)}
                      />
                      <span className="text-sm text-gray-700 font-sf-pro group-hover:text-[#19322F] transition-colors">
                        {amenity}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile sticky bar */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl md:hidden z-40 flex gap-3">
          <button
            type="button"
            onClick={() => router.push("/admin/properties")}
            className="flex-1 py-3 rounded-lg border border-gray-300 bg-white text-[#19322F] font-medium font-sf-pro"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="flex-1 py-3 rounded-lg bg-[#006655] text-white font-medium font-sf-pro flex justify-center items-center gap-2 disabled:opacity-60"
          >
            {isPending ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </main>
  );
}
