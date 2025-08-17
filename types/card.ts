// Card related types
export interface CardItem {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly content?: string;
  readonly category?: string;
  readonly tags?: readonly string[];
}

export interface CardItemProps {
  readonly item: CardItem;
}

export interface CardDisplayProps {
  readonly showCategory?: boolean;
  readonly showTags?: boolean;
  readonly maxTags?: number;
  readonly truncateDescription?: boolean;
}

export interface CardGridProps {
  readonly columns?: {
    readonly mobile?: number;
    readonly tablet?: number;
    readonly desktop?: number;
  };
  readonly gap?: string;
  readonly loading?: boolean;
}

export interface CollectionStatsProps {
  readonly showResources?: boolean;
  readonly showCategories?: boolean;
  readonly className?: string;
}
