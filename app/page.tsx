import { Suspense } from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/layout/page-header";
import CardGrid from "@/components/features/cards/card-grid";
import CardGridSkeleton from "@/components/common/loading/card-grid-skeleton";

// SEO optimization
export const metadata: Metadata = {
  title: "CardMove - Modern Card Collection",
  description: "Explore our curated collection of development resources, best practices, and insights across web development, design, and technology.",
  keywords: ["web development", "design", "technology", "best practices", "resources"],
  openGraph: {
    title: "CardMove - Modern Card Collection",
    description: "Explore our curated collection of development resources and insights",
    type: "website",
  },
};

// Main page component
const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader />
      
      <main id="main-content">
        <Suspense fallback={<CardGridSkeleton />}>
          <CardGrid />
        </Suspense>
      </main>
    </div>
  );
};

export default HomePage;
