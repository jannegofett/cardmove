"use client";

import { DragOverlay } from "@dnd-kit/core";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { CardItem } from "@/types/card";

interface CardDragOverlayProps {
  readonly activeItem: CardItem | null;
}

const CardDragOverlay = ({ activeItem }: CardDragOverlayProps) => {
  if (!activeItem) return null;

  return (
    <DragOverlay>
      <Card className="w-full shadow-2xl ring-2 ring-primary/30 rotate-2 scale-105">
        <CardHeader>
          <CardTitle className="line-clamp-2 flex items-center gap-2">
            <span className="text-muted-foreground text-xs">⋮⋮</span>
            {activeItem.title}
          </CardTitle>
          <CardDescription className="line-clamp-3">{activeItem.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {activeItem.content || `This is the content area for ${activeItem.title.toLowerCase()}.`}
          </p>
          {activeItem.category && (
            <div className="mt-3">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                {activeItem.category}
              </span>
            </div>
          )}
          {activeItem.tags && activeItem.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {activeItem.tags.slice(0, 3).map((tag) => (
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
    </DragOverlay>
  );
};

export default CardDragOverlay;
