import contourBand from "@/assets/contour-band.jpg.asset.json";
import earCuff from "@/assets/ear-cuff.jpg.asset.json";
import herringboneChain from "@/assets/herringbone-chain.jpg.asset.json";
import moltenHoops from "@/assets/molten-hoops.jpg.asset.json";
import pearlPendant from "@/assets/pearl-pendant.jpg.asset.json";
import ropeChain from "@/assets/rope-chain.jpg.asset.json";
import signetRing from "@/assets/signet-ring.jpg.asset.json";
import solisWaveRing from "@/assets/solis-wave-ring.jpg.asset.json";
import waveCuff from "@/assets/wave-cuff.jpg.asset.json";

export type ProductCategory = "Earrings" | "Necklaces" | "Cuffs" | "Rings" | "Bracelets";

export type StoreProduct = {
  slug: string;
  name: string;
  category: ProductCategory;
  image: string;
  material: string;
  badge: string;
  price: number;
  description: string;
  fit: string;
};

export const products: StoreProduct[] = [
  {
    slug: "travertine-signet-ring",
    name: "The Travertine Signet Ring",
    category: "Rings",
    image: signetRing.url,
    material: "18K Gold Vermeil",
    badge: "Signature",
    price: 2450,
    description: "A sculptural signet with the quiet character of a found heirloom.",
    fit: "Sizes 5–8",
  },
  {
    slug: "sculptural-wave-cuff",
    name: "Sculptural Wave Cuff",
    category: "Cuffs",
    image: waveCuff.url,
    material: "925 Sterling Silver",
    badge: "Sculptural",
    price: 1850,
    description: "An easy, fluid cuff shaped by the rhythm of a single line.",
    fit: "Comfort fit · adjustable",
  },
  {
    slug: "herringbone-fluid-chain",
    name: "Herringbone Fluid Chain",
    category: "Necklaces",
    image: herringboneChain.url,
    material: "925 Sterling Silver",
    badge: "Classic",
    price: 1650,
    description: "A close-to-the-skin chain with a supple, liquid finish.",
    fit: "16 in · 18 in",
  },
  {
    slug: "fluid-molten-hoops",
    name: "Fluid Molten Hoops",
    category: "Earrings",
    image: moltenHoops.url,
    material: "18K Gold Vermeil",
    badge: "Bestseller",
    price: 1250,
    description: "Softly irregular hoops with a little golden warmth.",
    fit: "Lightweight · pair",
  },
  {
    slug: "ribbed-pierce-free-ear-cuff",
    name: "Ribbed Pierce-Free Ear Cuff",
    category: "Earrings",
    image: earCuff.url,
    material: "Solid 925 Silver",
    badge: "Pierce-free",
    price: 950,
    description: "A tactile ear cuff that slips on without a piercing.",
    fit: "No piercing needed",
  },
  {
    slug: "baroque-pearl-droplet-pendant",
    name: "Baroque Pearl Droplet Pendant",
    category: "Necklaces",
    image: pearlPendant.url,
    material: "Cultured Freshwater Pearl",
    badge: "Unique gem",
    price: 2150,
    description: "A one-of-a-kind freshwater pearl, softly suspended on a fine chain.",
    fit: "Natural pearl silhouette",
  },
  {
    slug: "diamond-cut-rope-chain",
    name: "Diamond-Cut Rope Chain",
    category: "Necklaces",
    image: ropeChain.url,
    material: "925 Sterling Silver",
    badge: "Everyday",
    price: 1100,
    description: "A finely textured chain that catches the light from every angle.",
    fit: "Essential foundation layer",
  },
  {
    slug: "dual-contour-sculpted-band",
    name: "Dual Contour Sculpted Band",
    category: "Rings",
    image: contourBand.url,
    material: "18K Gold Vermeil",
    badge: "Modern heirloom",
    price: 1350,
    description: "Two polished curves meet in an understated sculptural band.",
    fit: "Sizes 6–8",
  },
  {
    slug: "solis-wave-ring",
    name: "The Solis Wave Ring",
    category: "Rings",
    image: solisWaveRing.url,
    material: "18K Gold Vermeil · 925 Silver",
    badge: "Featured piece",
    price: 2850,
    description:
      "A sculptural, hand-finished wave in recycled 925 sterling silver, dipped in 2.5 microns of 18K gold vermeil.",
    fit: "Sizes 5–9",
  },
];

export const categories: ProductCategory[] = ["Earrings", "Cuffs", "Necklaces", "Rings", "Bracelets"];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}