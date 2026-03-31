"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    + "-" + Date.now();
}

async function uploadImages(
  supabase: Awaited<ReturnType<typeof createClient>>,
  files: File[],
  propertyId: string
): Promise<string[]> {
  const urls: string[] = [];
  for (const file of files) {
    if (!file || file.size === 0) continue;
    const ext = file.name.split(".").pop();
    const path = `${propertyId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage
      .from("property-images")
      .upload(path, file, { upsert: false });
    if (!error) {
      const { data } = supabase.storage
        .from("property-images")
        .getPublicUrl(path);
      urls.push(data.publicUrl);
    }
  }
  return urls;
}

export async function createProperty(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const price = formData.get("price") as string;
  const status = formData.get("status") as string;
  const type = formData.get("type") as string;
  const description = formData.get("description") as string;
  const location = formData.get("location") as string;
  const area = Number(formData.get("area")) || 0;
  const yearBuilt = formData.get("year_built") ? Number(formData.get("year_built")) : null;
  const beds = Number(formData.get("beds")) || 0;
  const baths = Number(formData.get("baths")) || 0;
  const parking = Number(formData.get("parking")) || 0;
  const amenities = formData.getAll("amenities") as string[];
  const isFeatured = formData.get("is_featured") === "on";
  const imageFiles = formData.getAll("images") as File[];
  const latitude = formData.get("latitude") ? Number(formData.get("latitude")) : null;
  const longitude = formData.get("longitude") ? Number(formData.get("longitude")) : null;

  const slug = slugify(title);

  // Insert property first to get the id
  const { data: property, error } = await supabase
    .from("properties")
    .insert({
      title,
      price,
      status,
      type,
      description,
      location,
      area,
      year_built: yearBuilt,
      beds,
      baths,
      parking,
      amenities,
      is_featured: isFeatured,
      slug,
      images: [],
      latitude,
      longitude,
      is_active: true,
    })
    .select("id")
    .single();

  if (error || !property) {
    throw new Error(`Failed to create property: ${error?.message}`);
  }

  // Upload images
  const imageUrls = await uploadImages(supabase, imageFiles, property.id);

  if (imageUrls.length > 0) {
    await supabase
      .from("properties")
      .update({ images: imageUrls })
      .eq("id", property.id);
  }

  revalidatePath("/admin/properties");
  redirect("/admin/properties");
}

export async function updateProperty(id: string, formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const price = formData.get("price") as string;
  const status = formData.get("status") as string;
  const type = formData.get("type") as string;
  const description = formData.get("description") as string;
  const location = formData.get("location") as string;
  const area = Number(formData.get("area")) || 0;
  const yearBuilt = formData.get("year_built") ? Number(formData.get("year_built")) : null;
  const beds = Number(formData.get("beds")) || 0;
  const baths = Number(formData.get("baths")) || 0;
  const parking = Number(formData.get("parking")) || 0;
  const amenities = formData.getAll("amenities") as string[];
  const isFeatured = formData.get("is_featured") === "on";
  const imageFiles = formData.getAll("images") as File[];
  const latitude = formData.get("latitude") ? Number(formData.get("latitude")) : null;
  const longitude = formData.get("longitude") ? Number(formData.get("longitude")) : null;

  // Keep existing images unless new ones were uploaded
  const existingImagesRaw = formData.get("existing_images") as string;
  let existingImages: string[] = [];
  try {
    existingImages = JSON.parse(existingImagesRaw || "[]");
  } catch {
    existingImages = [];
  }

  const newImageUrls = await uploadImages(supabase, imageFiles, id);
  const allImages = [...existingImages, ...newImageUrls];

  const { error } = await supabase
    .from("properties")
    .update({
      title,
      price,
      status,
      type,
      description,
      location,
      area,
      year_built: yearBuilt,
      beds,
      baths,
      parking,
      amenities,
      is_featured: isFeatured,
      images: allImages,
      latitude,
      longitude,
    })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to update property: ${error.message}`);
  }

  revalidatePath("/admin/properties");
  revalidatePath(`/admin/properties/${id}/edit`);
  redirect("/admin/properties");
}

export async function togglePropertyActive(id: string, currentIsActive: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("properties")
    .update({ is_active: !currentIsActive })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to toggle property: ${error.message}`);
  }

  revalidatePath("/admin/properties");
}
