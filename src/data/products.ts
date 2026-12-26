export interface Product {
  id: string;
  name: string;
  category: string;
  priceCents: number;
  inStock: boolean;
}

export const PRODUCTS: Product[] = [
  { id: "core-audio-pro", name: "CoreAudio Pro Wireless", category: "Audio", priceCents: 14900, inStock: true },
  { id: "tactile-k1", name: "Tactile K1 Mechanical Keyboard", category: "Peripherals", priceCents: 11900, inStock: true },
  { id: "chrono-x", name: "Chrono X Smart Hub", category: "Smart Tech", priceCents: 19900, inStock: true },
];
