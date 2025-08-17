import { cardItems, APP_CONFIG } from "@/lib/constants";
import ClientOnly from "@/components/common/client-only";
import SortableCardGrid from "./sortable-card-grid";


const CardGrid = () => {
  if (!cardItems || cardItems.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center">
        <p className="text-muted-foreground">No cards available at the moment.</p>
      </div>
    );
  }

  return (
    <ClientOnly
      fallback={
        <div 
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${APP_CONFIG.GRID.GAP}`}
          role="grid"
          aria-label="Card collection"
        >
          {cardItems.map((item) => (
            <div key={item.id} role="gridcell">
              <div className="w-full h-48 animate-pulse rounded-lg bg-muted" />
            </div>
          ))}
        </div>
      }
    >
      <SortableCardGrid />
    </ClientOnly>
  );
};

export default CardGrid;
