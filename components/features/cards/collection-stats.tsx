import { cardItems, getUniqueCategories } from "@/lib/constants";

const CollectionStats = () => {
  const categories = getUniqueCategories();
  
  return (
    <div className="mb-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
      <span>{cardItems.length} resources</span>
      <span>•</span>
      <span>{categories.length} categories</span>
    </div>
  );
};

export default CollectionStats;
