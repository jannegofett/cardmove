"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { cardItems as initialCardItems, APP_CONFIG } from "@/lib/constants";
import SortableCardItem from "./sortable-card-item";
import CardDragOverlay from "./card-drag-overlay";
import type { CardItem } from "@/types/card";

const SortableCardGrid = () => {
  const [cardItems, setCardItems] = useState<readonly CardItem[]>(initialCardItems);
  const [activeItem, setActiveItem] = useState<CardItem | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const item = cardItems.find((item) => item.id === active.id);
    setActiveItem(item || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setCardItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove([...items], oldIndex, newIndex);
      });
    }
    setActiveItem(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={cardItems.map(item => item.id)} strategy={rectSortingStrategy}>
        <div 
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${APP_CONFIG.GRID.GAP}`}
          role="grid"
          aria-label="Sortable card collection"
        >
          {cardItems.map((item) => (
            <SortableCardItem key={item.id} item={item} />
          ))}
        </div>
      </SortableContext>
      <CardDragOverlay activeItem={activeItem} />
    </DndContext>
  );
};

export default SortableCardGrid;
