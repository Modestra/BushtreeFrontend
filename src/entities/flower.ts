export interface Flower {
  frost_resistance_zone: string;
  light: "sun" | "halfbody" | "shadow";
  watering: "often" | "welldone" | "rare" | "dry";
  period_bloosom_start: string;
  period_bloosom_end: string;
  color_main: string;
  color_other: string;
}

export interface FlowerExcluded {
  frost_resistance_zone: string;
  light: string;
  watering: string;
  period_bloosom_start: string;
  period_bloosom_end: string;
}

export interface FlowerOld {
  name: string;
  description: string;
  frost_resistance_zone: string;
  light: string;
  watering: string;
  color_main: string;
  color_other: string;
  period_bloosom_start: string;
  period_bloosom_end: string;
}

export interface FlowersResponce {}
