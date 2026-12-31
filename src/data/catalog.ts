import {
  BED_SIZES,
  calculatePrice,
  formatToman,
  type BedSize,
  type BedType,
} from "./pricing";

export type CatalogVariant = {
  sku: string;
  slug: string;
  title: string;
  bedType: BedType;
  size: BedSize;
  sizeLabel: string;
  hasCrown: boolean;
  priceToman: number;
  priceLabel: string;
};

const BED_TYPES: { value: BedType; label: string; sku: string }[] = [
  { value: "fixed", label: "بدون جک", sku: "FIXED" },
  { value: "lift", label: "جک‌دار", sku: "LIFT" },
];

const SIZE_SLUGS: Record<BedSize, string> = {
  "80-90": "80-90",
  "100-120": "100-120",
  "140": "140",
  "160-single": "160-single",
  "160-double": "160-double",
  "180-double": "180-double",
};

function createCatalog(): CatalogVariant[] {
  return BED_TYPES.flatMap((bed) =>
    BED_SIZES.flatMap((size) =>
      ([false, true] as const).map((hasCrown) => {
        const sizeSlug = SIZE_SLUGS[size.value];
        const crownSlug = hasCrown ? "with-crown" : "without-crown";
        const sku = `NB-${bed.sku}-${sizeSlug.toUpperCase()}-${hasCrown ? "CROWN" : "NO-CROWN"}`;
        const title = `تخت باکس ${bed.label} ${size.label} ${hasCrown ? "با تاج" : "بدون تاج"}`;
        const priceToman = calculatePrice(bed.value, size.value, hasCrown);

        return {
          sku,
          slug: `${bed.sku.toLowerCase()}-${sizeSlug}-${crownSlug}`,
          title,
          bedType: bed.value,
          size: size.value,
          sizeLabel: size.label,
          hasCrown,
          priceToman,
          priceLabel: formatToman(priceToman),
        };
      }),
    ),
  );
}

/**
 * The 24 actual price combinations: lift/fixed × six sizes × with/without crown.
 * Crown design and fabric are order customizations and never change the price.
 *
 * Internal catalog foundation only. Do not publish as a Torob feed until
 * product URLs, availability semantics, and Torob's accepted schema are verified.
 */
export const CATALOG_VARIANTS: CatalogVariant[] = createCatalog();

export function getCatalogVariant(sku: string): CatalogVariant | undefined {
  return CATALOG_VARIANTS.find((variant) => variant.sku === sku);
}
