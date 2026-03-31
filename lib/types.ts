export type PropertyStatus = "FOR SALE" | "FOR RENT" | "Exclusive" | "New Arrival";

export type Property = {
    id: string;
    title: string;
    location: string;
    latitude?: number | null;
    longitude?: number | null;
    price: string;
    beds: number;
    baths: number;
    area: number;
    images: string[];
    slug: string;
    status: PropertyStatus;
    isFeatured: boolean;
    createdAt: string;
};

export type PaginatedProperties = {
    data: Property[];
    count: number;
};

export type DefaultTranslations = {
    nav: {
        sell: string;
        buy: string;
        rent: string;
        login: string;
        signup: string;
        saved_homes: string;
    };
    home: {
        hero_title_start: string;
        hero_title_highlight: string;
        hero_title_end: string;
        featured_title: string;
        featured_subtitle: string;
        view_all: string;
        new_market_title: string;
        new_market_subtitle_1: string;
        new_market_subtitle_2: string;
        all: string;
        buy: string;
        rent: string;
    };
    property: {
        top_rated_agent: string;
        schedule_visit: string;
        contact_agent: string;
        features_title: string;
        sqm: string;
        bedrooms: string;
        bathrooms: string;
        garage: string;
        about_title: string;
        about_text_1: string;
        about_text_2: string;
        about_text_3: string;
        about_text_4: string;
        about_text_5: string;
        about_text_6: string;
        about_text_7: string;
        read_more: string;
        amenities_title: string;
        featured_badge: string;
        view_all_photos: string;
        amenities: {
            smart_home: string;
            pool: string;
            heating: string;
            ev: string;
        };
    };
    search: {
        placeholder: string;
        search_btn: string;
        filters: string;
    };
};
