// Configuration types
export interface GridConfig {
  readonly COLUMNS: {
    readonly MOBILE: number;
    readonly TABLET: number;
    readonly DESKTOP: number;
  };
  readonly GAP: string;
}

export interface AppConfig {
  readonly GRID: GridConfig;
  readonly ANIMATION: {
    readonly DURATION: number;
  };
}
