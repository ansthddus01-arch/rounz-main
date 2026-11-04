"use client";

import Image from "next/image";
import { motion } from "motion/react";

/** 피그마 아이콘 박스 크기 + 원본 이미지 크롭 위치 */
const MENUS = [
  { label: "AI 분석", src: "/images/widget_ai_analysis.png", box: [100, 100], crop: { left: "-4%", top: "-4%", width: "108%", height: "108%" } },
  { label: "가상피팅", src: "/images/widget_virtual_fitting.png", box: [100, 110], crop: { left: "-18.39%", top: "-13.64%", width: "136.78%", height: "113.64%" } },
  { label: "스토어", src: "/images/widget_stores.png", box: [100, 100], crop: { left: "-29%", top: "-13.22%", width: "158%", height: "126.45%" } },
  { label: "써보기예약", src: "/images/widget_tryon_reservation.png", box: [100, 88], crop: { left: "-15.3%", top: "-17.1%", width: "121%", height: "120.56%" } },
  { label: "렌즈맞춤", src: "/images/widget_lens_analysis.png", box: [105, 67], crop: { left: "-5.24%", top: "-8.49%", width: "107.62%", height: "112.51%" } },
] as const;

const u = (n: number) => `calc(var(--spacing) * ${n})`;

/** 반짝이 360도 회전 */
function Sparkle({ src, size, className, base = 0, duration }: { src: string; size: number; className: string; base?: number; duration: number }) {
  return (
    <motion.span
      aria-hidden
      className={`absolute ${className}`}
      style={{ width: u(size), height: u(size) }}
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

export default function QuickMenu() {
  return (
    <section aria-label="퀵메뉴 및 쿠폰" className="flex flex-col items-center gap-72 bg-ink py-64">
      <ul className="flex w-1440 items-center justify-center gap-150 max-md:w-full max-md:flex-wrap max-md:gap-x-90 max-md:gap-y-60 max-md:px-40">
        {MENUS.map((m) => (
          <li key={m.label}>
            <a href="#" className="group flex h-144 flex-col items-center justify-center gap-10">
              <span className="relative overflow-hidden transition-transform duration-300 group-hover:-translate-y-4" style={{ width: u(m.box[0]), height: u(m.box[1]) }}>
                <Image src={m.src} alt="" width={600} height={600} className="absolute max-w-none" style={m.crop} />
              </span>
              <span className="w-100 text-center fs-24 leading-none font-bold tracking-[-0.05em] text-snow max-md:w-auto max-md:fs-28">
                {m.label}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#"
        className="relative flex h-199 w-1729 flex-col items-center justify-center gap-10 overflow-hidden radius-15 max-md:w-[calc(100%-calc(var(--spacing)*80))]"
      >
        <Image src="/images/coupon_bg.jpg" alt="" fill sizes="90vw" className="object-cover" />
        <strong className="relative fs-48 leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-ink">2만원 즉시 할인 쿠폰</strong>
        <span className="relative fs-24 leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-ink">6월 한정, 결제 시 바로 할인받기</span>

        {/* 데코 위치는 쿠폰 중앙 기준(피그마 1729px 프레임) */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-1729 -translate-x-1/2">
          <Sparkle src="/images/coupon_star1.svg" size={33} className="top-38 left-445" duration={6} />
          <Sparkle src="/images/coupon_star2.svg" size={44.5} className="top-114 left-459" base={-35.8} duration={8} />
          <Sparkle src="/images/coupon_star3.svg" size={52.7} className="top-43 left-1167" base={-35.8} duration={7} />

          <motion.span
            className="absolute top-81 left-543 h-43 w-67"
            animate={{ scale: [1, 1.25, 1] }}
            transition={popTransition(0)}
          >
            <Image src="/images/coupon_truck.svg" alt="" fill unoptimized />
          </motion.span>
          <motion.span
            className="absolute top-124 left-1121 h-33 w-61"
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
