export type BedType = "lift" | "fixed";
export type BedSize =
  | "80-90"
  | "100-120"
  | "140"
  | "160-single"
  | "160-double"
  | "180-double";

export const BED_SIZES: { value: BedSize; label: string }[] = [
  { value: "80-90", label: "۸۰ تا ۹۰ سانتی‌متر" },
  { value: "100-120", label: "۱۰۰ تا ۱۲۰ سانتی‌متر" },
  { value: "140", label: "۱۴۰ سانتی‌متر" },
  { value: "160-single", label: "۱۶۰ سانتی‌متر یک‌تکه" },
  { value: "160-double", label: "۱۶۰ سانتی‌متر دوقلو" },
  { value: "180-double", label: "۱۸۰ سانتی‌متر دوقلو" },
];

export const FABRICS = ["ژاسمین", "رویال", "کاپریس", "الماس", "مازراتی", "پورشه"] as const;
export type Fabric = (typeof FABRICS)[number];

export type Crown = "none" | "standard" | "tall" | "winged" | "studded";
export const CROWNS: { value: Crown; label: string; extra: number }[] = [
  { value: "none", label: "بدون تاج", extra: 0 },
  { value: "standard", label: "تاج استاندارد", extra: 0 },
  { value: "tall", label: "تاج بلند (ارتفاع ۱۴۰)", extra: 3_500_000 },
  { value: "winged", label: "تاج بالدار", extra: 4_000_000 },
  { value: "studded", label: "تاج لمسه میخ‌کوب", extra: 3_000_000 },
];

const PRICES: Record<BedType, Record<BedSize, { withoutCrown: number; withStandardCrown: number }>> = {
  lift: {
    "80-90": { withoutCrown: 32_000_000, withStandardCrown: 41_200_000 },
    "100-120": { withoutCrown: 35_500_000, withStandardCrown: 46_700_000 },
    "140": { withoutCrown: 39_200_000, withStandardCrown: 52_600_000 },
    "160-single": { withoutCrown: 50_400_000, withStandardCrown: 66_500_000 },
    "160-double": { withoutCrown: 61_600_000, withStandardCrown: 77_800_000 },
    "180-double": { withoutCrown: 62_700_000, withStandardCrown: 80_500_000 },
  },
  fixed: {
    "80-90": { withoutCrown: 20_000_000, withStandardCrown: 29_200_000 },
    "100-120": { withoutCrown: 23_000_000, withStandardCrown: 34_000_000 },
    "140": { withoutCrown: 26_400_000, withStandardCrown: 40_500_000 },
    "160-single": { withoutCrown: 33_600_000, withStandardCrown: 50_000_000 },
    "160-double": { withoutCrown: 40_000_000, withStandardCrown: 55_800_000 },
    "180-double": { withoutCrown: 41_000_000, withStandardCrown: 58_800_000 },
  },
};

export function calculatePrice(type: BedType, size: BedSize, crown: Crown): number {
  const row = PRICES[type][size];
  if (crown === "none") return row.withoutCrown;
  const upgrade = CROWNS.find((item) => item.value === crown)?.extra ?? 0;
  return row.withStandardCrown + upgrade;
}

export function formatToman(amount: number): string {
  return `${new Intl.NumberFormat("fa-IR").format(amount)} تومان`;
}
