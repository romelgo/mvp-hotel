export type PropertyStatus = "FOR SALE" | "FOR RENT" | "Exclusive" | "New Arrival";

export type Property = {
    id: string;
    title: string;
    location: string;
    price: string;
    beds: number;
    baths: number;
    area: number;
    imageUrl: string;
    images?: string[];
    slug: string;
    status: PropertyStatus;
    isFeatured: boolean;
    createdAt: string;
};

export type PaginatedProperties = {
    data: Property[];
    count: number;
};
