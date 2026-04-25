/* ───── Product ───── */
export interface Product {
  id: number;
  category: string;
  title: string;
  spec: string;
  supplier: string;
  marketPrice: string;
  palPrice: string;
  moq: string;
  discount: string;
  badge: string;
  image: string;
  bg: string;
  /** Which industry segments this product targets */
  industries: string[];
  /** Search / discovery tags */
  tags: string[];
  /** Stock / status */
  stock: number;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

/* ───── User Profile ───── */
export interface UserProfile {
  id: string;
  name: string;
  company: string;
  email: string;
  industry: string;
  interests: string[];
  avatar?: string;
  createdAt: string;
}

/* ───── Industry definitions ───── */
export interface IndustryOption {
  id: string;
  label: string;
  icon: string;
  subInterests: { id: string; label: string }[];
}

export const INDUSTRIES: IndustryOption[] = [
  {
    id: "electronics",
    label: "Electronics",
    icon: "🔌",
    subInterests: [
      { id: "ic-chip", label: "IC / Chips" },
      { id: "pcb", label: "PCB / Circuit Boards" },
      { id: "sensor", label: "Sensors" },
      { id: "connector", label: "Connectors" },
      { id: "passive", label: "Passive Components" },
    ],
  },
  {
    id: "hardware",
    label: "Hardware & Tools",
    icon: "🔧",
    subInterests: [
      { id: "bearing", label: "Bearings" },
      { id: "valve", label: "Valves" },
      { id: "fastener", label: "Fasteners" },
      { id: "mold", label: "Molds / Dies" },
      { id: "cutting", label: "Cutting Tools" },
    ],
  },
  {
    id: "machinery",
    label: "Used Machinery",
    icon: "⚙️",
    subInterests: [
      { id: "cnc", label: "CNC Machining Centers" },
      { id: "injection", label: "Injection Molders" },
      { id: "boiler", label: "Boilers" },
      { id: "packaging-machine", label: "Packaging Equipment" },
    ],
  },
  {
    id: "packaging",
    label: "Packaging Materials",
    icon: "📋",
    subInterests: [
      { id: "carton", label: "Cartons / Boxes" },
      { id: "plastic", label: "Plastic / Shrink Wrap" },
      { id: "cushioning", label: "Cushioning Materials" },
      { id: "label", label: "Labels / Printing" },
    ],
  },
  {
    id: "chemical",
    label: "Chemicals",
    icon: "🧪",
    subInterests: [
      { id: "resin", label: "Resins" },
      { id: "solvent", label: "Solvents" },
      { id: "additive", label: "Additives" },
    ],
  },
  {
    id: "textile",
    label: "Textiles",
    icon: "🧵",
    subInterests: [
      { id: "fabric", label: "Fabrics" },
      { id: "yarn", label: "Yarns" },
      { id: "accessory", label: "Accessories" },
    ],
  },
  {
    id: "collectibles",
    label: "Collectibles & Niche",
    icon: "🏺",
    subInterests: [
      { id: "ceramics", label: "Ceramics" },
      { id: "antique", label: "Antiques" },
      { id: "art", label: "Art Pieces" },
      { id: "custom", label: "Custom / Non-Standard" },
    ],
  },
];
