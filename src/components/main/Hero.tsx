"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";

/**
 * 히어로 안경 써보기
 *  - 아래 안경을 누르면 그 안경이 모델 얼굴로 날아가 씌워진다 (motion layoutId 공유 레이아웃 애니메이션)
 *  - 다른 안경을 누르면 쓰던 안경은 제자리로 돌아가고 새 안경이 씌워진다. 쓰고 있는 안경을 다시 누르면 벗는다
 *  - 처음 들어오면 피그마에서 강조된 3번째(블랙 뿔테)가 한 번 저절로 씌워진다 (AUTO_WEAR)
 *
 * 이미지
 *  - crop: 진열용 상품 사진 (다리가 렌즈 안으로 비침)
 *  - wear: 얼굴에 씌울 때 쓰는 앞테만 남긴 사진. crop 과 캔버스(1408×462)와 위치가 같아 바꿔 끼워도 어긋나지 않음
 *
 * fit = 모델 이미지(hero_model_bare.png, 1324×1188) 기준 % 값
 *  - 두 렌즈 가운데를 두 눈동자(581.7, 420.1)·(770.3, 417.4)에 맞추고, 렌즈 간격 = 눈동자 간격 × 1.2,
 *    렌즈 중심은 눈동자보다 눈동자 간격의 5% 아래 (안경이 코에 걸친 위치)
 *  - 얼굴이 0.82° 기울어 있어 같은 각도로 돌린다
 */
const GLASSES = [
  { crop: "/images/hero_glasses1_crop.png", wear: "/images/hero_glasses1_wear.png", alt: "투명 라운드 안경", w: 294, fit: { left: 34.09, top: 30.1, width: 33.95 } },
  { crop: "/images/hero_glasses2_crop.png", wear: "/images/hero_glasses2_wear.png", alt: "투명 블루 안경", w: 294, fit: { left: 33.4, top: 29.77, width: 35.29 } },
  { crop: "/images/hero_glasses3_crop.png", wear: "/images/hero_glasses3_wear.png", alt: "블랙 뿔테 안경", w: 295, fit: { left: 34.31, top: 30.06, width: 33.51 } },
  { crop: "/images/hero_glasses4_crop.png", wear: "/images/hero_glasses4_wear.png", alt: "골드 메탈 안경", w: 319, fit: { left: 34.28, top: 30.48, width: 33.59 } },
];

/** 피그마 기본 하이라이트: 3번째(블랙 뿔테) */
const HIGHLIGHT = 2;
/** 처음 들어왔을 때 하이라이트 안경을 저절로 씌울지, 몇 ms 뒤에 */
const AUTO_WEAR = true;
const AUTO_WEAR_DELAY = 1200;
/** 얼굴 기울기 (모델 사진 눈동자 기울기) */
const FACE_TILT = -0.82;
/** 날아가는 움직임 */
const FLIGHT = { type: "spring", stiffness: 170, damping: 22, mass: 0.9 } as const;
/** next/image 가 같은 주소를 쓰도록 진열·얼굴·미리 불러오기에 같은 sizes 사용 */
const GLASSES_SIZES = "(max-width: 768px) 40vw, 360px";

export default function Hero() {
  const [worn, setWorn] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  const reduce = useReducedMotion();

  // 처음 한 번, 강조된 안경을 저절로 씌움 (사용자가 먼저 누르면 건너뜀)
  useEffect(() => {
    if (!AUTO_WEAR || touched) return;
    const t = setTimeout(() => setWorn((w) => (w === null ? HIGHLIGHT : w)), AUTO_WEAR_DELAY);
    return () => clearTimeout(t);
  }, [touched]);

  const toggle = (i: number) => {
    setTouched(true);
    setWorn((w) => (w === i ? null : i));
  };

  const flight = reduce ? { duration: 0 } : FLIGHT;
  const current = worn === null ? null : GLASSES[worn];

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

      <LayoutGroup>
        {/* 모델 (안경 없는 사진) + 씌운 안경 */}
        <div className="absolute top-378 left-574 h-683 w-761 max-md:top-546 max-md:left-1/2 max-md:-translate-x-1/2">
          <Image
            src="/images/hero_model_bare.png"
            alt={current ? `${current.alt}을 쓴 여성 모델` : "여성 모델"}
            width={1324}
            height={1188}
            preload
            className="absolute top-0 left-0 h-auto w-full max-w-none"
          />

          {/* 얼굴용 안경 미리 불러오기 (처음 씌울 때 빈 칸이 보이지 않게) */}
          <div aria-hidden className="pointer-events-none absolute size-0 overflow-hidden opacity-0">
            {GLASSES.map((g) => (
              <Image key={g.wear} src={g.wear} alt="" width={1408} height={462} sizes={GLASSES_SIZES} loading="eager" />
            ))}
          </div>

          {current && worn !== null && (
            <motion.button
              key={worn}
              type="button"
              layoutId={`hero-glasses-${worn}`}
              transition={flight}
              onClick={() => toggle(worn)}
              aria-label={`${current.alt} 벗기`}
              className="absolute z-10 cursor-pointer drop-shadow-[0_calc(var(--spacing)*7)_calc(var(--spacing)*6)_rgba(60,40,40,0.28)]"
              style={{
                left: `${current.fit.left}%`,
                top: `${current.fit.top}%`,
                width: `${current.fit.width}%`,
                rotate: FACE_TILT,
              }}
            >
              <Image src={current.wear} alt="" width={1408} height={462} sizes={GLASSES_SIZES} className="h-auto w-full" />
              {/* 날아오는 동안은 진열 사진이 보이다가, 얼굴에 닿으면 앞테만 남은 사진으로 바뀜 */}
              <motion.span
                aria-hidden
                className="absolute inset-0"
                initial={{ opacity: reduce ? 0 : 1 }}
                animate={{ opacity: 0 }}
                transition={{ delay: reduce ? 0 : 0.35, duration: reduce ? 0 : 0.25 }}
              >
                <Image src={current.crop} alt="" width={1408} height={462} sizes={GLASSES_SIZES} className="h-auto w-full" />
              </motion.span>
            </motion.button>
          )}
        </div>

        {/* 안경 목록 - 누르면 얼굴에 씌워짐 */}
        <ul className="absolute top-853 left-1/2 flex -translate-x-1/2 items-end gap-74 max-md:top-1110 max-md:gap-24">
          {GLASSES.map((g, i) => {
            const isWorn = worn === i;
            const isActive = worn === null ? i === HIGHLIGHT : false;
            return (
              <li key={g.crop} style={{ width: `calc(var(--spacing) * ${g.w})` }} className="relative max-md:w-190!">
                {/* 자리 유지용 (안경이 얼굴로 가도 줄이 흔들리지 않게) */}
                <Image
                  src={g.crop}
                  alt=""
                  aria-hidden
                  width={1408}
                  height={462}
                  sizes={GLASSES_SIZES}
                  className={`h-auto w-full transition-opacity duration-300 ${isWorn ? "opacity-15" : "opacity-0"}`}
                />
                {!isWorn && (
                  <motion.button
                    type="button"
                    layoutId={`hero-glasses-${i}`}
                    transition={flight}
                    onClick={() => toggle(i)}
                    aria-label={`${g.alt} 써보기`}
                    className={`group absolute inset-0 cursor-pointer transition-[opacity,filter] duration-300 ${
                      isActive
                        ? "drop-shadow-[0_0_5px_#007be5]"
                        : "opacity-50 blur-[1px] hover:opacity-100 hover:blur-none hover:drop-shadow-[0_0_5px_#007be5] focus-visible:opacity-100 focus-visible:blur-none"
                    }`}
                    whileHover={reduce ? undefined : { y: -6 }}
                  >
                    <Image src={g.crop} alt="" width={1408} height={462} sizes={GLASSES_SIZES} className="h-auto w-full" />
                  </motion.button>
                )}
              </li>
            );
          })}
        </ul>
      </LayoutGroup>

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
