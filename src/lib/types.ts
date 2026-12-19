export type Mode = 'walk' | 'cycle' | 'drive';
export type Category = 'hotel' | 'eat' | 'cafe' | 'park' | 'museum' | 'nightlife' | 'market';
export interface LatLng { lat: number; lng: number }
// Demo venue record (used only when no Google Maps key is set)
export interface PlaceSeed {
  id: string; name: string; category: Category; blurb: string;
  dx: number; dy: number; // km east / north of the user (demo data only)
  open: number; close: number; // hours, close > 24 means after midnight
  offer?: string; priceFrom?: number; // hotels: starting price per night (NPR)
  phone?: string; email?: string; website?: string;
}
export interface Photo { src: string; attributions: { name: string; uri: string }[] }
export interface Place {
  id: string; name: string; category: Category; blurb: string;
  lat: number; lng: number; km: number; minutes: Record<Mode, number>;
  source: 'demo' | 'google';
  offer?: string; priceFrom?: number;
  phone?: string; email?: string; website?: string;
  open?: number; close?: number; openNow?: boolean; hours?: string[];
  rating?: number; ratingCount?: number; mapsUrl?: string; photos?: Photo[];
}

export interface Post {
  id: string;
  placeId: string;
  caption: string;
  image: string;
  createdAt: string;
}
