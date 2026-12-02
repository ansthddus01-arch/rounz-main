"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import type { OnlyRounzTab, Product } from "@/lib/products";

const won = (n: number) => n.toLocaleString("ko-KR");

/**
 * 오른쪽 배너 - 브랜드(탭)마다 모델 이미지와 문구가 바뀜
 *  - style:work 는 피그마 시안 그대로(only_banner.jpg)
 *  - 나머지는 각 브랜드 상품의 착용 컷(image.rounz.com, next.config remotePatterns 허용)
 */
type Banner = { image: string; alt: string; title: [string, string]; desc: string; position?: string };
const BANNERS: Record<string, Banner> = {
  basic: {
    image: "https://image.rounz.com/_data/product/ROUNZBASIC/ROUNZ-BASIC-B3/ROUNZ-BASIC-B3_06.webp",
    alt: "라운즈 베이직 메탈 안경을 쓴 여성 모델",
    title: ["매일 손이 가는", "데일리 베이직 프레임"],
    desc: "가볍고 편안한 착용감, 부담 없는 가격의 데일리 아이웨어",
    position: "50% 30%",
  },
  stylework: {
    image: "/images/only_banner.jpg",
    alt: "스타일워크 안경을 쓴 두 모델",
    title: ["취향에 맞게 고르는", "아이웨어 스타일 가이드"],
    desc: "베이직부터 트렌디한 프레임까지, style:work 추천 아이웨어",
  },
  standard: {
    image: "https://image.rounz.com/_data/product/ROUNZSTANDARD/ROUNZ-STANDARD-BASIC-03-BLACK(50)/ROUNZ-STANDARD-BASIC-03-BLACK(50)_09.webp",
    alt: "라운즈 스탠다드 안경을 쓴 남성 모델",
    title: ["가볍게 완성하는", "티타늄 스탠다드 핏"],
    desc: "초경량 소재와 정교한 마감, 기본에 충실한 스탠다드 안경",
    position: "50% 25%",
  },
};

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.li
      className="w-245"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
      transition={{ duration: 0.25, delay: index * 0.04, ease: "easeOut" }}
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
          {/* 호버: 다른 구도 이미지로 부드럽게 겹쳐 바뀜 (튀는 움직임 없이 아주 살짝 확대) */}
          <motion.div
            className="absolute inset-0"
            initial={false}
            animate={{ scale: hovered ? 1.03 : 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={product.image} alt={product.name} fill sizes="245px" className="object-cover" />
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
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
  const banner = BANNERS[tab.key] ?? BANNERS.stylework;
  const sectionRef = useRef<HTMLElement>(null);
  // 섹션이 가까워지면(아래 800px 전) 다른 브랜드 상품 사진을 미리 받아 둠
  const near = useInView(sectionRef, { once: true, margin: "0px 0px 800px 0px" });
  const move = (dir: 1 | -1) => setActive((i) => (i + dir + tabs.length) % tabs.length);

  return (
    <section ref={sectionRef} aria-labelledby="only-rounz-title" className="relative flex flex-col items-center bg-snow px-240 py-100 max-md:px-40">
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

        {/* 다른 브랜드 상품 사진 미리 불러오기 (탭을 넘길 때 빈 칸 없이 바로 보이게) */}
        <div aria-hidden className="pointer-events-none absolute size-0 overflow-hidden opacity-0">
          {near && tabs.flatMap((t) =>
            t.products.flatMap((p) => [
              <Image key={`${t.key}-${p.id}-m`} src={p.image} alt="" width={245} height={246} sizes="245px" loading="eager" />,
              <Image key={`${t.key}-${p.id}-h`} src={p.hoverImage} alt="" width={245} height={246} sizes="245px" loading="eager" />,
            ]),
          )}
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
            {/* 브랜드별 모델 이미지 - 모두 깔아두고 선택된 것만 보이게 (전환 시 깜빡임 없이 크로스페이드) */}
            {tabs.map((t) => {
              const b = BANNERS[t.key] ?? BANNERS.stylework;
              const on = t.key === tab.key;
              return (
                <motion.div
                  key={t.key}
                  aria-hidden={!on}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 1.06 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={b.image}
                    alt={on ? b.alt : ""}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectPosition: b.position ?? "50% 50%" }}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              );
            })}
            <span aria-hidden className="absolute inset-0 bg-black/30" />
            <AnimatePresence mode="wait">
              <motion.div
                key={tab.key}
                className="relative flex w-full flex-col items-center gap-15 text-center uppercase"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
                transition={{ duration: 0.25 }}
              >
                <p className="fs-16 leading-none font-bold tracking-[-0.05em] text-gold max-md:fs-24">{tab.label}</p>
                <div className="flex flex-col gap-10 text-snow">
                  <h3 className="fs-40 leading-[1.25] font-bold tracking-[-0.05em] whitespace-nowrap max-md:fs-56">
                    {banner.title[0]}
                    <br />
                    {banner.title[1]}
                  </h3>
                  <p className="fs-14 leading-none tracking-[-0.05em] max-md:fs-22">{banner.desc}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </a>
        </div>
      </div>
    </section>
  );
}
