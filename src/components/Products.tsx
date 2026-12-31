import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownLeft, ArrowLeft, Search, X } from "lucide-react";
import {
  products,
  CATEGORY_LABELS,
  buildWhatsappUrl,
  type Product,
  type ProductCategory,
} from "../data/products";

type Filter = ProductCategory | "all";

export default function Products() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("fa");
    return products.filter((product) => {
      const matchesCategory = filter === "all" || product.category === filter;
      const searchableText = `${product.name} ${product.summary}`.toLocaleLowerCase("fa");
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [filter, query]);

  return (
    <section id="products" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="mb-3 block text-xs font-bold tracking-wider text-[#8c6527]">
              نمونه‌کارهای تولید نگین‌باکس
            </span>
            <h2 className="text-3xl font-extrabold text-[#1a1816] md:text-4xl">
              مدل‌های تخت باکس نگین‌باکس
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-gray-500">
            تخت‌ها در کارگاه نگین‌باکس و بر اساس سفارش شما ساخته می‌شوند.
            نوع جک، ابعاد و داشتن تاج قیمت را مشخص می‌کند؛ مدل تاج و پارچه را
            می‌توانید مطابق سلیقه‌تان انتخاب کنید، بدون هزینه اضافه.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 border-b border-gray-100 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(CATEGORY_LABELS) as Filter[]).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  filter === category
                    ? "bg-[#1a1816] text-white"
                    : "bg-[#f8f7f4] text-gray-600 hover:bg-gray-200"
                }`}
              >
                {CATEGORY_LABELS[category]}
              </button>
            ))}
          </div>

          <label className="relative block w-full md:max-w-xs">
            <Search
              size={17}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="جستجوی مدل..."
              aria-label="جستجوی مدل‌های تخت باکس"
              className="w-full rounded-full border border-transparent bg-[#f8f7f4] py-3 pl-4 pr-11 text-sm outline-none transition-colors focus:border-[#c9a76a] focus:bg-white"
            />
          </label>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-[#f8f7f4] py-16 text-center">
            <p className="mb-4 font-medium text-gray-500">
              مدلی با این مشخصات پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
              className="rounded-full bg-[#1a1816] px-6 py-2.5 text-sm text-white transition-colors hover:bg-[#8c6527]"
            >
              نمایش همه مدل‌ها
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#eeeae2] bg-white transition-shadow hover:shadow-lg"
                  onClick={() => setSelectedProduct(product)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedProduct(product);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`مشاهده جزئیات ${product.name}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f8f7f4]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {product.mediaTag && (
                      <span className="absolute right-3 top-3 rounded-md bg-white/90 px-3 py-1.5 text-xs font-bold text-[#1a1816] shadow-sm backdrop-blur">
                        {product.mediaTag}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-3 flex items-center justify-between gap-3 text-[11px] font-bold text-gray-400">
                      <span>{product.categoryLabel}</span>
                      <span>{product.metaIndicator}</span>
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-[#1a1816]">
                      {product.name}
                    </h3>
                    <p className="mb-5 flex-1 text-sm leading-7 text-gray-500">
                      {product.summary}
                    </p>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedProduct(product);
                      }}
                      className="inline-flex w-full items-center justify-between rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-[#1a1816] transition-colors hover:border-[#1a1816] hover:bg-[#1a1816] hover:text-white"
                    >
                      مشاهده جزئیات و سفارش
                      <ArrowLeft size={16} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <div className="mt-10 flex justify-center">
          <a
            href="#price-configurator"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1a1816] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#8c6527]"
          >
            انتخاب مشخصات و مشاهده قیمت
            <ArrowDownLeft size={17} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
            role="presentation"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 16 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="selected-product-title"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute left-4 top-4 z-10 rounded-full bg-white/90 p-2 shadow transition-colors hover:bg-white"
                aria-label="بستن جزئیات"
              >
                <X size={20} />
              </button>
              <div className="grid md:grid-cols-2">
                <div className="aspect-square bg-[#f8f7f4] md:aspect-auto">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-7 md:p-10">
                  <span className="mb-4 self-start rounded-md bg-[#f8f7f4] px-3 py-1.5 text-xs font-bold text-[#8c6527]">
                    {selectedProduct.categoryLabel}
                  </span>
                  <h3
                    id="selected-product-title"
                    className="mb-4 text-2xl font-extrabold text-[#1a1816] md:text-3xl"
                  >
                    {selectedProduct.name}
                  </h3>
                  <p className="mb-7 text-sm leading-8 text-gray-500">
                    {selectedProduct.summary}
                  </p>
                  <div className="mb-7 space-y-3 rounded-xl bg-[#f8f7f4] p-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">دسته‌بندی</span>
                      <span className="font-medium text-[#1a1816]">{selectedProduct.categoryLabel}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-gray-500">ویژگی</span>
                      <span className="font-medium text-[#1a1816]">{selectedProduct.metaIndicator}</span>
                    </div>
                  </div>
                  <a
                    href={buildWhatsappUrl(selectedProduct.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1a1816] py-3.5 font-medium text-white transition-colors hover:bg-[#8c6527]"
                  >
                    مشاوره و سفارش در واتساپ
                    <ArrowLeft size={17} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
