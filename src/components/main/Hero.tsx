"use client";

import Image from "next/image";
import { motion } from "motion/react";

const GLASSES = [
  { src: "/images/hero_glasses1_crop.png", alt: "투명 라운드 안경", w: 294 },
  { src: "/images/hero_glasses2_crop.png", alt: "투명 블루 안경", w: 294 },
  { src: "/images/hero_glasses3_crop.png", alt: "블랙 뿔테 안경", w: 295 },
  { src: "/images/hero_glasses4_crop.png", alt: "골드 메탈 안경", w: 319 },
];

/** 피그마 기본 하이라이트: 3번째(블랙 뿔테) */
const HIGHLIGHT = 2;

export default function Hero() {
  return (
    <section
      aria-label="메인 비주얼"
      className="relative h-1022 overflow-hidden bg-[radial-gradient(closest-side,#c8dbfd,#a7c6fd)] max-md:h-1300"
    >
      {/* 1. 텍스트 고정 */}
      <h2 className="absolute top-144 left-1/2 -translate-x-1/2 text-center font-display fs-144 leading-none whitespace-nowrap text-point uppercase max-md:top-220 max-md:fs-104">
        <span className="block">Find your</span>
        <span className="block">perfect fit</span>
      </h2>

      {/* 모델 */}
      <div className="absolute top-352 left-579 h-693 w-748 max-md:top-520 max-md:left-1/2 max-md:-translate-x-1/2">
        <Image
          src="/images/hero_model.png"
          alt="안경을 쓴 여성 모델"
          width={1270}
          height={1239}
          priority
          className="absolute top-0 left-0 h-auto w-full max-w-none"
        />
      </div>

      {/* 안경 목록 (피그마 그대로 고정 표시) */}
      <ul className="absolute top-853 left-1/2 flex -translate-x-1/2 items-end gap-74 max-md:top-1110 max-md:gap-24">
        {GLASSES.map((g, i) => {
          const isActive = i === HIGHLIGHT;
          return (
            <li key={g.src} style={{ width: `calc(var(--spacing) * ${g.w})` }} className="max-md:w-190!">
              <Image
                src={g.src}
                alt={g.alt}
                width={1408}
                height={462}
                className={`h-auto w-full ${
                  isActive
                    ? "drop-shadow-[0_0_5px_#007be5]"
                    : "opacity-50 blur-[1px]"
                }`}
              />
            </li>
          );
        })}
      </ul>

      {/* 3. 하단 퀵메뉴 - 느린 위아래 바운스 */}
      <motion.div
        className="absolute top-715 left-1724 h-107 w-146 max-md:top-auto max-md:bottom-40 max-md:left-auto max-md:right-40 max-md:scale-150 max-md:origin-bottom-right"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <a href="#ai-face-analysis" className="block size-full" aria-label="AI 서비스 알아보기">
          <span className="absolute top-0 left-0 flex items-center justify-center rounded-full bg-snow px-20 py-10 fs-13 leading-none font-semibold tracking-[-0.05em] whitespace-nowrap text-point uppercase">
            AI 서비스 알아보기
          </span>
          <Image
            src="/images/hero_bubble_tail.svg"
            alt=""
            width={23}
            height={12}
            unoptimized
            className="absolute top-28 left-96 h-12 w-23"
          />
          <span className="absolute top-43 left-82 flex rounded-full bg-[#e3f2ff] p-12 drop-shadow-[0_4px_5px_rgba(0,123,229,0.3)]">
            <Image
              src="/images/hero_ai_icon.png"
              alt=""
              width={1254}
              height={1254}
              className="size-40 shadow-[0_10px_10px_rgba(0,123,229,0.25)]"
            />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
