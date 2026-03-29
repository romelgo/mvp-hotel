import React from "react";
import NavBar from "./components/layout/NavBar";
import HeroSection from "./components/home/HeroSection";
import FeaturedCollections from "./components/home/FeaturedCollections";
import NewInMarket from "./components/home/NewInMarket";
import { fetchProperties } from "@/lib/fetchProperties";

const ITEMS_PER_PAGE = 8;

type Props = {
  searchParams: Promise<{ page?: string; q?: string; beds?: string; baths?: string; type?: string }>;
};

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const currentPage = Math.max(1, parseInt(params.page ?? "1", 10));
  const query = params.q;
  const beds = params.beds ? parseInt(params.beds, 10) : undefined;
  const baths = params.baths ? parseInt(params.baths, 10) : undefined;
  const type = params.type;

  const isSearchActive = !!query || !!beds || !!baths || (!!type && type !== 'All');

  const [marketResult, featuredResult] = await Promise.all([
    fetchProperties({ page: currentPage, limit: ITEMS_PER_PAGE, isFeatured: false, q: query, beds, baths, type }),
    fetchProperties({ isFeatured: true, limit: 2 }),
  ]);

  const totalPages = Math.ceil(marketResult.count / ITEMS_PER_PAGE);

  return (
    <>
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <HeroSection totalCount={marketResult.count} />
        {!isSearchActive && <FeaturedCollections properties={featuredResult.data} />}
        <NewInMarket
          properties={marketResult.data}
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={marketResult.count}
        />
      </main>
    </>
  );
}
