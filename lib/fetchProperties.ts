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
        images: row.images && row.images.length > 0 ? row.images : (row.image_url ? [row.image_url, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'] : []),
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
    q?: string;
    beds?: number;
    baths?: number;
    type?: string;
};

export async function fetchProperties({
    page = 1,
    limit = 8,
    isFeatured,
    status,
    q,
    beds,
    baths,
    type,
}: FetchOptions = {}): Promise<PaginatedProperties> {
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    let query = supabase
        .from("properties")
        .select("*", { count: "exact" })
        .eq("is_active", true)
        .order("created_at", { ascending: true })
        .range(from, to);

    if (isFeatured !== undefined) {
        query = query.eq("is_featured", isFeatured);
    }

    if (status) {
        query = query.eq("status", status);
    }

    if (q) {
        // Escape special LIKE characters to avoid pattern injection
        const safeQ = q.replace(/[%_\\]/g, (c) => `\\${c}`);
        query = query.ilike("title", `%${safeQ}%`);
    }

    if (beds && beds > 0) {
        query = query.gte("beds", beds);
    }

    if (baths && baths > 0) {
        query = query.gte("baths", baths);
    }

    if (type && type !== 'All') {
        query = query.ilike("title", `%${type}%`);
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
        .eq("is_active", true)
        .single();

    if (error) {
        console.error("[fetchPropertyBySlug] Supabase error:", error.message);
        return null;
    }

    return data ? mapRow(data) : null;
}
