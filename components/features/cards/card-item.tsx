import { memo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { CardItemProps } from "@/types/card";

const CardItem = ({ item }: CardItemProps) => {
  return (
    <Card className="w-full transition-all duration-200 hover:shadow-md hover:-translate-y-1">
      <CardHeader>
        <CardTitle className="line-clamp-2">{item.title}</CardTitle>
        <CardDescription className="line-clamp-3">{item.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {item.content || `This is the content area for ${item.title.toLowerCase()}.`}
        </p>
        {item.category && (
          <div className="mt-3">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
              {item.category}
            </span>
          </div>
        )}
        {item.tags && item.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Memoize the component for performance optimization
const CardItemMemo = memo(CardItem);
CardItemMemo.displayName = "CardItem";

export default CardItemMemo;
