import { motion } from "framer-motion";
import { ArrowDownLeft } from "lucide-react";
import { products } from "../data/products";

export default function Products() {
  return (
    <section id="products" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="mb-3 block text-xs font-bold tracking-wider text-[#8c6527]">
              نمونه‌کارهای تولید نگین‌باکس
            </span>
            <h2 className="text-3xl font-extrabold text-[#1a1816] md:text-4xl">
              یک تخت، با انتخاب‌های دلخواه شما
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-gray-500">
            تخت‌ها در کارگاه نگین‌باکس و بر اساس سفارش شما ساخته می‌شوند.
            نوع جک، ابعاد و داشتن تاج قیمت را مشخص می‌کند؛ مدل تاج و پارچه را
            می‌توانید مطابق سلیقه‌تان انتخاب کنید، بدون هزینه اضافه.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="group overflow-hidden rounded-2xl border border-[#eeeae2] bg-white"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#f8f7f4]">
                <img
                  src={product.image}
                  alt={`نمونه تخت باکس تولید نگین‌باکس شماره ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <span className="mb-1 block text-xs text-[#8c6527]">
                    نمونه تولید {index + 1}
                  </span>
                  <h3 className="font-bold text-[#1a1816]">
                    تخت باکس سفارشی نگین‌باکس
                  </h3>
                </div>
                <span className="shrink-0 rounded-full bg-[#f8f7f4] px-3 py-1.5 text-xs text-gray-500">
                  تولید کارگاهی
                </span>
              </div>
            </motion.article>
          ))}
        </div>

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
    </section>
  );
}
