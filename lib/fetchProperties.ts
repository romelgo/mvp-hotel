import { supabase } from "./supabase";
import { Property, PaginatedProperties } from "./types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRow(row: any): Property {
    return {
        id: row.id,
        title: row.title,
        location: row.location,
        price: row.price,
        beds: row.beds,
        baths: row.baths,
        area: row.area,
        imageUrl: row.image_url,
        images: row.images || [],
        slug: row.slug || "",
        status: row.status,
        isFeatured: row.is_featured,
        createdAt: row.created_at,
    };
}

type FetchOptions = {
    page?: number;     // 1-indexed
    limit?: number;
    isFeatured?: boolean;
    status?: string;
};

export async function fetchProperties({
    page = 1,
    limit = 8,
    isFeatured,
    status,
}: FetchOptions = {}): Promise<PaginatedProperties> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    let query = supabase
        .from("properties")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: true })
        .range(from, to);

    if (isFeatured !== undefined) {
        query = query.eq("is_featured", isFeatured);
    }

    if (status) {
        query = query.eq("status", status);
    }

    const { data, error, count } = await query;

    if (error) {
        console.error("[fetchProperties] Supabase error:", error.message);
        return { data: [], count: 0 };
    }

    return {
        data: (data ?? []).map(mapRow),
        count: count ?? 0,
    };
}

export async function fetchPropertyBySlug(slug: string): Promise<Property | null> {
    const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("slug", slug)
        .single();

    if (error) {
        console.error("[fetchPropertyBySlug] Supabase error:", error.message);
        return null;
    }

    return data ? mapRow(data) : null;
}
