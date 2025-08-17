import CollectionStats from "@/components/features/cards/collection-stats";

const PageHeader = () => {
  return (
    <header className="mb-12 text-center">
      <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Card Collection
      </h1>
      <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
        Discover curated resources and insights across web development, design, and technology.
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        💡 Drag and drop cards to reorder them
      </p>
      <CollectionStats />
    </header>
  );
};

export default PageHeader;
