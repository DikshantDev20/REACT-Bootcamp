export type Product = {
  id: string;
  name: string;
  icon: string;
  price: number;
  manufacturer: string;
  color: string;
  details: string;
};

export const productData: Product[] = [
  {
    id: "p1",
    name: "Smart Watch Pro",
    icon: "⌚",
    price: 129.99,
    manufacturer: "TimeCore",
    color: "Midnight Black",
    details:
      "A lightweight smartwatch with health tracking, call notifications, and 7-day battery life.",
  },
  {
    id: "p2",
    name: "Wireless Earbuds",
    icon: "🎧",
    price: 79.5,
    manufacturer: "SoundNest",
    color: "Pearl White",
    details:
      "True wireless earbuds with noise isolation, low-latency mode, and compact charging case.",
  },
  {
    id: "p3",
    name: "Gaming Mouse X",
    icon: "🖱️",
    price: 59.0,
    manufacturer: "ByteGear",
    color: "Neon Blue",
    details:
      "Ergonomic gaming mouse with adjustable DPI, RGB profile memory, and durable click switches.",
  },
  {
    id: "p4",
    name: "Portable Speaker Mini",
    icon: "🔊",
    price: 45.25,
    manufacturer: "BassLine",
    color: "Coral Red",
    details:
      "Pocket-size Bluetooth speaker with rich bass, IPX5 splash resistance, and USB-C fast charging.",
  },
];
