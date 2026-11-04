"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { OnlyRounzTab, Product } from "@/lib/products";

const won = (n: number) => n.toLocaleString("ko-KR");

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.li
      className="w-245"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <a
        href={product.url}
        target="_blank"
        rel="noreferrer"
        className="flex flex-col gap-12"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <div className="relative h-246 w-245 overflow-hidden bg-[#f6f6f6]">
          {/* 호버: 제품 바운스 + 다른 구도 이미지 */}
          <motion.div
            className="absolute inset-0"
            animate={hovered ? { y: [0, -18, 0, -8, 0], scale: 1.04 } : { y: 0, scale: 1 }}
            transition={hovered ? { duration: 0.8, ease: "easeOut" } : { duration: 0.3 }}
          >
            <Image src={product.image} alt={product.name} fill sizes="245px" className="object-cover" />
            <motion.div className="absolute inset-0" initial={false} animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.35 }}>
              <Image src={product.hoverImage} alt="" fill sizes="245px" className="object-cover" />
            </motion.div>
          </motion.div>
        </div>

        <div className="flex flex-col gap-12 fs-13 leading-none tracking-[-0.05em] text-ink uppercase max-md:fs-22">
          <p>{product.brand}</p>
          <p className="truncate">{product.name}</p>
          <p className="flex items-center gap-15">
            <span>{won(product.salePrice)}</span>
            {product.discountRate > 0 && (
              <>
                <del className="text-ink/30">{won(product.originalPrice)}</del>
                <span className="text-sale">{product.discountRate}%</span>
              </>
            )}
          </p>
        </div>
      </a>
    </motion.li>
  );
}

export default function OnlyRounz({ tabs }: { tabs: OnlyRounzTab[] }) {
  // 피그마 기본 선택: style:work
  const [active, setActive] = useState(() => Math.max(0, tabs.findIndex((t) => t.key === "stylework")));
  const tab = tabs[active];
  const move = (dir: 1 | -1) => setActive((i) => (i + dir + tabs.length) % tabs.length);

  return (
    <section aria-labelledby="only-rounz-title" className="flex flex-col items-center bg-snow px-240 py-100 max-md:px-40">
      <div className="flex w-1444 flex-col items-center gap-40 max-md:w-full">
        <div className="flex flex-col items-center gap-37">
          <h2 id="only-rounz-title" className="fs-40 leading-none font-bold tracking-[-0.05em] text-point uppercase max-md:fs-56">
            only rounz
          </h2>

          <div className="flex items-center gap-40">
            <button type="button" aria-label="이전 브랜드" onClick={() => move(-1)} className="relative size-26 cursor-pointer transition-transform hover:-translate-x-4 max-md:size-40">
              <Image src="/images/only_arrow_prev.svg" alt="" fill unoptimized />
            </button>
            <ul role="tablist" className="flex items-center gap-150 fs-20 leading-none tracking-[-0.05em] whitespace-nowrap uppercase max-md:gap-50 max-md:fs-28">
              {tabs.map((t, i) => (
                <li key={t.key}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    onClick={() => setActive(i)}
                    className={`relative cursor-pointer py-4 transition-colors ${i === active ? "text-ink" : "text-ink/30 hover:text-ink/60"}`}
                  >
                    {t.label}
                    {i === active && (
                      <motion.span layoutId="only-rounz-underline" className="absolute inset-x-0 -bottom-6 h-2 bg-ink" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" aria-label="다음 브랜드" onClick={() => move(1)} className="relative size-26 cursor-pointer transition-transform hover:translate-x-4 max-md:size-40">
              <Image src="/images/only_arrow_next.svg" alt="" fill unoptimized />
            </button>
          </div>
        </div>

        <div className="flex w-full items-center justify-center gap-42 max-md:flex-col-reverse max-md:gap-80">
          <ul className="flex min-h-321 items-center gap-20 max-md:w-full max-md:justify-center">
            <AnimatePresence mode="wait">
              {tab.products.map((p, i) => (
                <ProductCard key={`${tab.key}-${p.id}`} product={p} index={i} />
              ))}
            </AnimatePresence>
          </ul>

          <a href="#" className="group relative flex h-620 w-627 flex-col items-center justify-end overflow-hidden rounded-br-[calc(var(--spacing)*55)] px-129 py-50 max-md:w-full">
            <Image
              src="/images/only_banner.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span aria-hidden className="absolute inset-0 bg-black/30" />
            <div className="relative flex w-full flex-col items-center gap-15 text-center uppercase">
              <AnimatePresence mode="wait">
                <motion.p
                  key={tab.key}
                  className="fs-16 leading-none font-bold tracking-[-0.05em] text-gold max-md:fs-24"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  {tab.label}
                </motion.p>
              </AnimatePresence>
              <div className="flex flex-col gap-10 text-snow">
                <h3 className="fs-40 leading-[1.25] font-bold tracking-[-0.05em] max-md:fs-56">
                  취향에 맞게 고르는
                  <br />
                  아이웨어 스타일 가이드
                </h3>
                <p className="fs-14 leading-none tracking-[-0.05em] max-md:fs-22">
                  베이직부터 트렌디한 프레임까지, {tab.label} 추천 아이웨어
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
