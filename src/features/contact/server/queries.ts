import { siteConfig } from "@/config/site";
import { ContactServiceOption } from "../types";

export const SERVICE_OPTIONS: ContactServiceOption[] = [
  { id: "Packaging & Boîtes Rigides", label: "Packaging & Boîtes", tag: "Luxe" },
  { id: "Édition Corporate & Catalogues", label: "Édition & Catalogues", tag: "Prestige" },
  { id: "Papeterie de Prestige & Cartes 700g", label: "Papeterie (Cartes 700g)", tag: "Artisan" },
  { id: "Dorure à Chaud & Finitions d'Art", label: "Dorure & Relief", tag: "Finitions" },
  { id: "Signalétique & Panneaux Dibond", label: "Signalétique & Dibond", tag: "Grand Format" },
  { id: "Textile & Goodies de Marque", label: "Objets & Goodies", tag: "Cadeaux" },
];

export const QUANTITY_OPTIONS = [
  "100 - 300 ex (Prototype)",
  "500 - 1 000 ex",
  "2 000 - 5 000 ex",
  "10 000+ ex (Industriel)",
];

/**
 * Server query for contact metadata or configuration
 */
export async function getContactConfig() {
  return {
    contactEmail: siteConfig.email,
    phoneDisplay: siteConfig.phoneDisplay,
    services: SERVICE_OPTIONS,
    quantities: QUANTITY_OPTIONS,
  };
}
