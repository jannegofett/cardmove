import { APP_CONFIG } from "@/lib/constants";

const CardGridSkeleton = () => (
  <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${APP_CONFIG.GRID.GAP}`}>
    {Array.from({ length: 12 }, (_, i) => (
      <div
        key={i}
        className="h-48 w-full animate-pulse rounded-lg bg-muted"
        aria-label="Loading card"
      />
    ))}
  </div>
);

export default CardGridSkeleton;
