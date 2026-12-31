import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "../data/products";
import {
  BED_SIZES,
  CROWN_STYLES,
  FABRICS,
  calculatePrice,
  formatToman,
  type BedType,
  type BedSize,
  type CrownStyle,
  type Fabric,
} from "../data/pricing";

export default function ProductConfigurator() {
  const [type, setType] = useState<BedType>("lift");
  const [size, setSize] = useState<BedSize>("140");
  const [hasCrown, setHasCrown] = useState(true);
  const [crownStyle, setCrownStyle] = useState<CrownStyle>("standard");
  const [fabric, setFabric] = useState<Fabric>("ژاسمین");

  const price = useMemo(
    () => calculatePrice(type, size, hasCrown),
    [type, size, hasCrown],
  );
  const sizeLabel = BED_SIZES.find((item) => item.value === size)?.label ?? "";
  const crownLabel = hasCrown
    ? CROWN_STYLES.find((item) => item.value === crownStyle)?.label ?? ""
    : "بدون تاج";

  const message = [
    "سلام، برای ثبت سفارش/استعلام تخت باکس از سایت نگین‌باکس پیام می‌دهم.",
    `نوع تخت: ${type === "lift" ? "جک‌دار" : "بدون جک"}`,
    `ابعاد: ${sizeLabel}`,
    `تاج: ${crownLabel}`,
    `پارچه: ${fabric}`,
    `قیمت اعلام‌شده در سایت: ${price.toLocaleString("fa-IR")} تومان`,
    "لطفاً موجودی و قیمت نهایی را تأیید کنید.",
  ].join("\n");

  return (
    <section id="price-configurator" className="bg-[#f8f7f4] py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-bold tracking-wider text-[#8c6527]">
            سفارش متناسب با فضای شما
          </span>
          <h2 className="mb-3 text-3xl font-extrabold text-[#1a1816] md:text-4xl">
            تخت باکس دلخواهتان را سفارش دهید
          </h2>
          <p className="text-sm leading-7 text-gray-500">
            مشخصات تخت را انتخاب کنید؛ قیمت بر اساس نوع تخت، ابعاد و داشتن یا نداشتن تاج محاسبه می‌شود.
            مدل تاج و پارچه روی قیمت تأثیری ندارند.
          </p>
        </div>

        <div className="grid gap-6 rounded-2xl border border-[#e5e2db] bg-white p-5 shadow-sm md:grid-cols-[1.2fr_0.8fr] md:p-8">
          <div className="space-y-6">
            <fieldset>
              <legend className="mb-3 text-sm font-bold text-[#1a1816]">۱. نوع تخت</legend>
              <div className="grid grid-cols-2 gap-3">
                {([
                  { value: "lift", label: "تخت جک‌دار" },
                  { value: "fixed", label: "تخت بدون جک" },
                ] as const).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setType(option.value)}
                    aria-pressed={type === option.value}
                    className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${type === option.value ? "border-[#8c6527] bg-[#8c6527]/10 text-[#76501c]" : "border-gray-200 text-gray-600 hover:border-[#c9a76a]"}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="bed-size" className="mb-3 block text-sm font-bold text-[#1a1816]">
                ۲. ابعاد تخت
              </label>
              <select
                id="bed-size"
                value={size}
                onChange={(event) => setSize(event.target.value as BedSize)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#8c6527]"
              >
                {BED_SIZES.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className="mb-3 text-sm font-bold text-[#1a1816]">۳. تاج تخت</legend>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setHasCrown(false)}
                  aria-pressed={!hasCrown}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${!hasCrown ? "border-[#8c6527] bg-[#8c6527]/10 text-[#76501c]" : "border-gray-200 text-gray-600 hover:border-[#c9a76a]"}`}
                >
                  بدون تاج
                </button>
                <button
                  type="button"
                  onClick={() => setHasCrown(true)}
                  aria-pressed={hasCrown}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${hasCrown ? "border-[#8c6527] bg-[#8c6527]/10 text-[#76501c]" : "border-gray-200 text-gray-600 hover:border-[#c9a76a]"}`}
                >
                  با تاج
                </button>
              </div>
              {hasCrown && (
                <div className="mt-4">
                  <p className="mb-2 text-xs text-gray-500">مدل تاج دلخواهتان را انتخاب کنید؛ همه مدل‌ها قیمت یکسان دارند.</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {CROWN_STYLES.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setCrownStyle(option.value)}
                        aria-pressed={crownStyle === option.value}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-3 text-right text-sm transition ${crownStyle === option.value ? "border-[#8c6527] bg-[#8c6527]/10 text-[#76501c]" : "border-gray-200 text-gray-600 hover:border-[#c9a76a]"}`}
                      >
                        <span>{option.label}</span>
                        {crownStyle === option.value && <CheckCircle2 size={17} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </fieldset>

            <div>
              <label htmlFor="bed-fabric" className="mb-3 block text-sm font-bold text-[#1a1816]">
                ۴. نوع پارچه
              </label>
              <select
                id="bed-fabric"
                value={fabric}
                onChange={(event) => setFabric(event.target.value as Fabric)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#8c6527]"
              >
                {FABRICS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <p className="mt-2 text-xs text-gray-400">انتخاب پارچه روی قیمت تخت تأثیری ندارد.</p>
            </div>
          </div>

          <aside className="flex flex-col justify-between rounded-2xl bg-[#1a1816] p-6 text-white md:p-7">
            <div>
              <span className="text-xs text-white/60">قیمت بر اساس انتخاب شما</span>
              <div className="my-4 text-3xl font-extrabold leading-relaxed text-[#e2c48e]">
                {formatToman(price)}
              </div>
              <div className="space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex justify-between gap-3"><span className="text-white/55">نوع تخت</span><span>{type === "lift" ? "جک‌دار" : "بدون جک"}</span></div>
                <div className="flex justify-between gap-3"><span className="text-white/55">ابعاد</span><span>{sizeLabel}</span></div>
                <div className="flex justify-between gap-3"><span className="text-white/55">تاج</span><span>{crownLabel}</span></div>
                <div className="flex justify-between gap-3"><span className="text-white/55">پارچه</span><span>{fabric}</span></div>
              </div>
            </div>
            <div className="mt-8">
              <a
                href={buildWhatsappUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#1ebe5b]"
              >
                <MessageCircle size={18} /> ارسال مشخصات در واتساپ <ArrowLeft size={17} />
              </a>
              <p className="mt-3 text-center text-[11px] leading-6 text-white/45">
                قیمت اعلام‌شده بر اساس لیست فعلی است؛ جزئیات سفارش هنگام ثبت نهایی تأیید می‌شود.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
