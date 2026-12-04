"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { CSSProperties } from "react";

/** 피그마 아이콘 박스 크기 + 원본 이미지 크롭 위치 */
const MENUS = [
  { label: "AI 분석", src: "/images/widget_ai_analysis.png", box: [100, 100], crop: { left: "-4%", top: "-4%", width: "108%", height: "108%" } },
  { label: "가상피팅", src: "/images/widget_virtual_fitting.png", box: [100, 110], crop: { left: "-18.39%", top: "-13.64%", width: "136.78%", height: "113.64%" } },
  { label: "스토어", src: "/images/widget_stores.png", box: [100, 100], crop: { left: "-29%", top: "-13.22%", width: "158%", height: "126.45%" } },
  { label: "써보기예약", src: "/images/widget_tryon_reservation.png", box: [100, 88], crop: { left: "-15.3%", top: "-17.1%", width: "121%", height: "120.56%" } },
  { label: "렌즈맞춤", src: "/images/widget_lens_analysis.png", box: [105, 67], crop: { left: "-5.24%", top: "-8.49%", width: "107.62%", height: "112.51%" } },
] as const;

/** 아이콘 박스: 모바일은 --qm 배율로 줄인다 (피그마 모바일 45px = 데스크톱 100 × 0.84375) */
const box = (n: number) => `calc(var(--spacing) * ${n} * var(--qm, 1))`;

type SparkleProps = { src: string; size: number; mSize: number; className: string; base?: number; duration: number };

/** 반짝이 360도 회전 (size: 데스크톱, mSize: 모바일 - 피그마 모바일 px × 1.875) */
function Sparkle({ src, size, mSize, className, base = 0, duration }: SparkleProps) {
  return (
    <motion.span
      aria-hidden
      className={`absolute [--sz:var(--sz-d)] max-md:[--sz:var(--sz-m)] ${className}`}
      style={{ "--sz-d": size, "--sz-m": mSize, width: "calc(var(--spacing) * var(--sz))", height: "calc(var(--spacing) * var(--sz))" } as CSSProperties}
      initial={{ rotate: base }}
      animate={{ rotate: base + 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      <Image src={src} alt="" fill unoptimized />
    </motion.span>
  );
}

/** 트럭 → 쿠폰 순서로 스케일 확대 */
const popTransition = (delay: number) => ({
  duration: 0.7,
  delay,
  repeat: Infinity,
  repeatDelay: 1.4,
  ease: "easeInOut" as const,
});

/*
  모바일 수치는 피그마 "메인페이지(M)" 480px 프레임 기준 (모바일 단위 = 피그마 px × 1.875)
  - 아이콘 45px, 라벨 14px, 아이콘 사이 32px, 5개 한 줄 가운데 정렬
  - 쿠폰 440 × 80, 제목 18px / 부제 12px
*/
export default function QuickMenu() {
  return (
    <section aria-label="퀵메뉴 및 쿠폰" className="flex flex-col items-center gap-72 bg-ink py-64 max-md:gap-90 max-md:py-78 max-md:[--qm:0.84375]">
      <ul className="flex w-1440 items-center justify-center gap-150 max-md:w-full max-md:gap-60">
        {MENUS.map((m) => (
          <li key={m.label}>
            <a href="#" className="group flex h-144 flex-col items-center justify-center gap-10 max-md:h-137 max-md:gap-18.75">
              <span className="relative overflow-hidden transition-transform duration-300 group-hover:-translate-y-4" style={{ width: box(m.box[0]), height: box(m.box[1]) }}>
                <Image src={m.src} alt="" width={600} height={600} className="absolute max-w-none" style={m.crop} />
              </span>
              <span className="w-100 text-center fs-24 leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-snow max-md:w-auto max-md:fs-26.25">
                {m.label}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#"
        className="relative flex h-199 w-1729 flex-col items-center justify-center gap-10 overflow-hidden radius-15 max-md:h-150 max-md:w-825 max-md:gap-18.75 max-md:radius-9.375"
      >
        <Image src="/images/coupon_bg.jpg" alt="" fill sizes="90vw" className="object-cover" />
        <strong className="relative fs-48 leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-ink max-md:fs-33.75">2만원 즉시 할인 쿠폰</strong>
        <span className="relative fs-24 leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-ink max-md:fs-22.5">6월 한정, 결제 시 바로 할인받기</span>

        {/* 데코 위치는 쿠폰 중앙 기준(피그마 1729px 프레임), 모바일은 쿠폰 440px 프레임 기준 */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-1729 -translate-x-1/2 max-md:w-825">
          <Sparkle src="/images/coupon_star1.svg" size={33} mSize={26.25} className="top-38 left-445 max-md:top-22.5 max-md:left-118" duration={6} />
          <Sparkle src="/images/coupon_star2.svg" size={44.5} mSize={22.5} className="top-114 left-459 max-md:top-101.25 max-md:left-122" base={-35.8} duration={8} />
          <Sparkle src="/images/coupon_star3.svg" size={52.7} mSize={28.125} className="top-43 left-1167 max-md:top-37.5 max-md:left-680.5" base={-35.8} duration={7} />

          <motion.span
            className="absolute top-81 left-543 h-43 w-67 max-md:top-62 max-md:left-180 max-md:h-30 max-md:w-47"
            animate={{ scale: [1, 1.25, 1] }}
            transition={popTransition(0)}
          >
            <Image src="/images/coupon_truck.svg" alt="" fill unoptimized />
          </motion.span>
          <motion.span
            className="absolute top-124 left-1121 h-33 w-61 max-md:top-90 max-md:left-628 max-md:h-28 max-md:w-52.5"
            animate={{ scale: [1, 1.25, 1] }}
            transition={popTransition(0.7)}
          >
            <Image src="/images/coupon_ticket.svg" alt="" fill unoptimized />
          </motion.span>
        </div>
      </a>
    </section>
  );
}
