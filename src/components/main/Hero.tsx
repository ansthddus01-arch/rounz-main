"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LayoutGroup, motion, useInView, useReducedMotion } from "motion/react";

/**
 * 히어로 안경 써보기
 *  - 자동 애니메이션(클릭 없음), 피그마 순서대로 한 안경마다
 *    ① 진열 줄에서 선택되어 파란 하이라이트(GLOW) → ② 하이라이트가 사라지고(FADE)
 *    → ③ 얼굴로 날아가 씌워짐(쓰던 안경은 제자리로) → HOLD 뒤 다음 안경 선택.
 *    motion layoutId 공유 레이아웃 애니메이션
 *  - 히어로가 화면에 보일 때만 돌아간다 (useInView)
 *  - 얼굴로 가는 안경은 처음부터 wear(앞테만) 이미지라 날아가는 동안 다리가 보이지 않는다
 *
 * 이미지
 *  - 실제 라운즈 상품(products.json 의 id)의 정면 사진에서 배경을 지운 것
 *  - crop: 진열용 (다리가 렌즈 안으로 비침)
 *  - wear: 얼굴에 씌울 때 쓰는 앞테만 남긴 사진. crop 과 캔버스 크기·위치가 같아 바꿔 끼워도 어긋나지 않음
 *  - fit 은 렌즈 간격 = 눈동자 간격 × 1.12 (실제 상품 테가 두꺼워 1.2 보다 살짝 작게)
 *
 * fit = 모델 이미지(hero_model_bare.png, 1324×1188) 기준 % 값
 *  - 두 렌즈 가운데를 두 눈동자(581.7, 420.1)·(770.3, 417.4)에 맞추고, 렌즈 간격 = 눈동자 간격 × 1.2,
 *    렌즈 중심은 눈동자보다 눈동자 간격의 5% 아래 (안경이 코에 걸친 위치)
 *  - 얼굴이 0.82° 기울어 있어 같은 각도로 돌린다
 */
const GLASSES = [
  { id: "3015148", crop: "/images/hero_rz_3015148_crop.png", wear: "/images/hero_rz_3015148_wear.png", alt: "라운즈스탠다드 BASIC 09 그레이 안경테", width: 751, height: 261, w: 294, fit: { left: 34.89, top: 29.87, width: 32.4 } },
  { id: "3019693", crop: "/images/hero_rz_3019693_crop.png", wear: "/images/hero_rz_3019693_wear.png", alt: "라운즈스탠다드 RS THIN 02 브라운 하바나&골드 안경테", width: 752, height: 270, w: 294, fit: { left: 35.78, top: 30.19, width: 30.59 } },
  { id: "3015144", crop: "/images/hero_rz_3015144_crop.png", wear: "/images/hero_rz_3015144_wear.png", alt: "라운즈스탠다드 BASIC 08 블랙 안경테", width: 752, height: 265, w: 295, fit: { left: 35.09, top: 30.05, width: 31.96 } },
  { id: "3019668", crop: "/images/hero_rz_3019668_crop.png", wear: "/images/hero_rz_3019668_wear.png", alt: "라운즈스탠다드 RS BLOWLINE 02 블랙&골드 하금테", width: 752, height: 249, w: 300, fit: { left: 34.68, top: 29.99, width: 32.8 } },
];

/** 피그마 기본 하이라이트: 3번째(블랙 뿔테) - 자동 순환도 여기서 시작 */
const HIGHLIGHT = 2;
/** 첫 하이라이트 유지(ms) / 하이라이트 유지(ms) / 하이라이트가 사라지는 시간(ms) / 한 안경을 쓰고 있는 시간(ms) */
const FIRST_DELAY = 1200;
const GLOW = 900;
const FADE = 450;
const HOLD = 2600;
/** 얼굴 기울기 (모델 사진 눈동자 기울기) */
const FACE_TILT = -0.82;
/** 날아가는 움직임 */
const FLIGHT = { type: "spring", stiffness: 170, damping: 22, mass: 0.9 } as const;
/** next/image 가 같은 주소를 쓰도록 진열·얼굴·미리 불러오기에 같은 sizes 사용 */
const GLASSES_SIZES = "(max-width: 768px) 40vw, 360px";

type HeroState = { worn: number | null; left: number | null; target: number | null; stage: "glow" | "fade" };

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3 });
  // worn: 지금 얼굴에 있는 안경 / left: 방금 얼굴에서 내려가는 안경
  // target: 진열 줄에서 선택된 다음 안경 / stage: glow(하이라이트) → fade(하이라이트 사라짐) → 얼굴로
  const [{ worn, left, target, stage }, setState] = useState<HeroState>({ worn: null, left: null, target: HIGHLIGHT, stage: "glow" });
  const reduce = useReducedMotion();

  // 자동 애니메이션 (화면에 보일 때만): 선택·하이라이트 → 하이라이트 사라짐 → 씌우기 → HOLD 뒤 다음 안경 선택
  useEffect(() => {
    if (!inView) return;
    let t: ReturnType<typeof setTimeout>;
    if (target === null) {
      t = setTimeout(() => setState((s) => ({ ...s, target: s.worn === null ? HIGHLIGHT : (s.worn + 1) % GLASSES.length, stage: "glow" })), HOLD);
    } else if (stage === "glow") {
      t = setTimeout(() => setState((s) => ({ ...s, stage: "fade" })), worn === null ? FIRST_DELAY : GLOW);
    } else {
      t = setTimeout(() => setState((s) => ({ worn: s.target, left: s.worn, target: null, stage: "glow" })), FADE);
    }
    return () => clearTimeout(t);
  }, [inView, worn, target, stage]);

  const flight = reduce ? { duration: 0 } : FLIGHT;
  const current = worn === null ? null : GLASSES[worn];

  return (
    <section
      ref={sectionRef}
      aria-label="메인 비주얼"
      className="relative h-1022 overflow-hidden bg-[radial-gradient(closest-side,#c8dbfd,#a7c6fd)] max-md:h-1260"
    >
      {/* 1. 텍스트 고정 */}
      <h2 className="absolute top-144 left-1/2 -translate-x-1/2 text-center font-display fs-144 leading-none whitespace-nowrap text-point uppercase max-md:top-270 max-md:fs-105">
        <span className="block">Find your</span>
        <span className="block">perfect fit</span>
      </h2>

      <LayoutGroup>
        {/* 모델 (안경 없는 사진) + 씌운 안경 */}
        {/* 모바일: 피그마처럼 화면 폭을 꽉 채우고 아래 끝까지 내려와 배경이 남지 않게 (높이 445px 기준 cover) */}
        <div className="absolute top-378 left-574 h-683 w-761 max-md:top-440 max-md:left-1/2 max-md:h-834.5 max-md:w-930 max-md:-translate-x-1/2">
          <Image
            src="/images/hero_model_bare.png"
            alt="안경을 바꿔 쓰는 여성 모델"
            width={1324}
            height={1188}
            preload
            className="absolute top-0 left-0 h-auto w-full max-w-none"
          />

          {/* 얼굴용 안경 미리 불러오기 (처음 씌울 때 빈 칸이 보이지 않게) */}
          <div aria-hidden className="pointer-events-none absolute size-0 overflow-hidden opacity-0">
            {GLASSES.map((g) => (
              <Image key={g.wear} src={g.wear} alt="" width={g.width} height={g.height} sizes={GLASSES_SIZES} loading="eager" />
            ))}
          </div>

          {/* 얼굴로 가는 안경: 처음부터 앞테만 남은 사진(wear)이라 날아가는 동안 다리가 보이지 않음 */}
          {current && worn !== null && (
            <motion.div
              key={worn}
              aria-hidden
              layoutId={`hero-glasses-${worn}`}
              transition={flight}
              layoutCrossfade={false}
              className="pointer-events-none absolute z-10 drop-shadow-[0_calc(var(--spacing)*7)_calc(var(--spacing)*6)_rgba(60,40,40,0.28)]"
              style={{
                left: `${current.fit.left}%`,
                top: `${current.fit.top}%`,
                width: `${current.fit.width}%`,
                rotate: FACE_TILT,
              }}
            >
              <Image src={current.wear} alt="" width={current.width} height={current.height} sizes={GLASSES_SIZES} className="h-auto w-full" />
            </motion.div>
          )}
        </div>

        {/* 안경 목록 - 자동으로 하나씩 얼굴로 날아갔다 돌아옴 */}
        <ul className="pointer-events-none absolute top-853 left-1/2 flex -translate-x-1/2 items-end gap-74 max-md:top-1123 max-md:gap-45">
          {GLASSES.map((g, i) => {
            const isWorn = worn === i;
            const isTarget = target === i;
            const isGlow = isTarget && stage === "glow";
            return (
              <li key={g.crop} style={{ width: `calc(var(--spacing) * ${g.w})` }} className="relative max-md:w-168.75!">
                {/* 자리 유지용 (안경이 얼굴로 가도 줄이 흔들리지 않게, 보이지 않음) */}
                <Image src={g.crop} alt="" aria-hidden width={g.width} height={g.height} sizes={GLASSES_SIZES} className="invisible h-auto w-full" />
                {!isWorn && (
                  <motion.div
                    layoutId={`hero-glasses-${i}`}
                    transition={flight}
                    layoutCrossfade={false}
                    className="absolute inset-0"
                  >
                    {/* 얼굴에서 내려오는 안경: 출발할 땐 앞테 사진, 자리에 거의 닿으면 진열 사진으로 (다리가 얼굴 위에 보이지 않게) */}
                    {(() => {
                      const leaving = left === i && !reduce;
                      const swap = { delay: 0.45, duration: 0.3 };
                      return (
                        <>
                          <motion.div initial={leaving ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={swap}>
                            {/* 흐림·투명도는 안쪽 이미지에 (layoutId 요소의 opacity 는 motion 이 덮어씀) */}
                            <Image
                              src={g.crop}
                              alt={g.alt}
                              width={g.width}
                              height={g.height}
                              sizes={GLASSES_SIZES}
                              className={`h-auto w-full transition-[opacity,filter] duration-500 ${
                                isGlow ? "drop-shadow-[0_0_5px_#007be5]" : isTarget ? "" : "opacity-50 blur-[1px]"
                              }`}
                            />
                          </motion.div>
                          {leaving && (
                            <motion.div
                              aria-hidden
                              className="absolute inset-0"
                              initial={{ opacity: 1 }}
                              animate={{ opacity: 0 }}
                              transition={swap}
                            >
                              <Image src={g.wear} alt="" width={g.width} height={g.height} sizes={GLASSES_SIZES} className="h-auto w-full" />
                            </motion.div>
                          )}
                        </>
                      );
                    })()}
                  </motion.div>
                )}
              </li>
            );
          })}
        </ul>
      </LayoutGroup>
      {/* 3. 하단 퀵메뉴 - 느린 위아래 바운스 */}
      <motion.div
        className="absolute top-715 left-1724 h-107 w-146 max-md:top-auto max-md:bottom-262 max-md:left-auto max-md:right-39 max-md:scale-150 max-md:origin-bottom-right"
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
