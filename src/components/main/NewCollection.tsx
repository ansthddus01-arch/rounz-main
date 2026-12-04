"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type Variants } from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import type { NewInModel } from "@/lib/products";

/**
 * 신제품 (PUBLIC BEACON)
 *  - 좌우 화살표: 다른 제품(모델)으로 넘김 - 옆으로 밀려나며 바뀜
 *  - 컬러 스와치: 같은 제품의 다른 컬러 - 제자리에서 부드럽게 겹쳐 바뀜
 *  - 모바일: 피그마처럼 화살표 없이, 제품 이미지를 좌우로 밀어서(스와이프) 다른 제품으로 넘김
 */
/** 이 거리(px) 이상 가로로 밀면 다음/이전 제품 */
const SWIPE_PX = 40;
type Change = { kind: "model" | "color"; dir: 1 | -1 };

const SLIDE = { type: "spring", stiffness: 120, damping: 18 } as const;

const visualVariants: Variants = {
  enter: (c: Change) =>
    c.kind === "model" ? { opacity: 0, x: 120 * c.dir, rotate: 8 * c.dir, scale: 1 } : { opacity: 0, x: 0, rotate: 0, scale: 0.97 },
  center: { opacity: 1, x: 0, rotate: 0, scale: 1, transition: SLIDE },
  exit: (c: Change) =>
    c.kind === "model"
      ? { opacity: 0, x: -120 * c.dir, rotate: -8 * c.dir, transition: SLIDE }
      : { opacity: 0, scale: 1.02, transition: { duration: 0.35 } },
};

const textVariants: Variants = {
  enter: (c: Change) => (c.kind === "model" ? { opacity: 0, x: 40 * c.dir, y: 0 } : { opacity: 0, x: 0, y: 10 }),
  center: { opacity: 1, x: 0, y: 0, transition: { duration: 0.3 } },
  exit: (c: Change) =>
    c.kind === "model" ? { opacity: 0, x: -40 * c.dir, transition: { duration: 0.2 } } : { opacity: 0, y: -10, transition: { duration: 0.15 } },
};

export default function NewCollection({ items }: { items: NewInModel[] }) {
  const [modelIdx, setModelIdx] = useState(0);
  const [colorIdx, setColorIdx] = useState(items[0]?.defaultColor ?? 0);
  // 마지막 변화가 모델 넘김인지(방향 포함) 컬러 변경인지
  const [change, setChange] = useState<Change>({ kind: "model", dir: 1 });

  const model = items[modelIdx];
  const item = model.colors[colorIdx] ?? model.colors[0];
  const isModel = change.kind === "model";

  const goModel = (step: 1 | -1) => {
    const next = (modelIdx + step + items.length) % items.length;
    setChange({ kind: "model", dir: step });
    setModelIdx(next);
    setColorIdx(items[next].defaultColor);
  };
  const pickColor = (i: number) => {
    if (i === colorIdx) return;
    setChange({ kind: "color", dir: 1 });
    setColorIdx(i);
  };

  // 마우스 위치에 따라 제품이 기울어지는 3D 틸트
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 15 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // 스와이프로 제품 넘기기 (터치·펜만 - 마우스는 틸트와 화살표를 씀)
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const onSwipeStart = (e: PointerEvent<HTMLDivElement>) => {
    swipeStart.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY };
  };
  const onSwipeEnd = (e: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) return;
    goModel(dx < 0 ? 1 : -1);
  };

  return (
    <section aria-labelledby="new-in-title" className="relative overflow-hidden bg-ink px-240 py-120 max-md:px-37.5 max-md:py-180">
      <div className="relative w-889 max-md:flex max-md:w-full max-md:flex-col">
        <div className="flex flex-col gap-24 leading-none max-md:order-1 max-md:gap-45">
          <p className="font-[Arial,sans-serif] fs-56 font-bold tracking-[-0.05em] text-point max-md:fs-105">New In</p>
          <h2 id="new-in-title" className="flex flex-col fs-108 font-black uppercase max-md:fs-90">
            <span className="text-white">public beacon</span>
            <AnimatePresence mode="wait" initial={false} custom={change}>
              <motion.span
                key={`${model.model} ${item.code}`}
                className="text-outline"
                custom={change}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {model.model} {item.code}
              </motion.span>
            </AnimatePresence>
          </h2>
        </div>

        <div className="mt-80 flex flex-col gap-36 text-snow max-md:order-3 max-md:mt-90 max-md:gap-45">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={item.id}
              className="fs-28 leading-[calc(var(--spacing)*24)] font-bold tracking-[-0.05em] max-md:fs-37.5 max-md:leading-[1.2]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {item.name}
            </motion.p>
          </AnimatePresence>
          <p className="fs-20 leading-[calc(var(--spacing)*24)] font-medium tracking-[-0.05em] max-md:fs-30 max-md:leading-[1.5]">
            문화와 예술을 재해석해 새로운 스타일로
            <br />
            승화한 패션 아이웨어 브랜드입니다.
          </p>
        </div>

        {/* 컬러 - 같은 제품의 다른 컬러 */}
        <ul className="mt-40 flex gap-10 max-md:order-4 max-md:mt-60 max-md:gap-18.75" aria-label="컬러 선택">
          {model.colors.map((c, i) => (
            <motion.li
              key={c.id}
              initial={isModel ? { opacity: 0, scale: 0.6 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: isModel ? 0.1 + i * 0.05 : 0 }}
            >
              <button
                type="button"
                onClick={() => pickColor(i)}
                aria-label={`${c.swatchLabel} (${c.code.toUpperCase()})`}
                aria-pressed={i === colorIdx}
                style={{ background: c.swatch }}
                className={`relative block size-30 cursor-pointer rounded-full transition-[box-shadow,transform] hover:scale-110 max-md:size-45 ${
                  i === colorIdx ? "shadow-[0_0_0_calc(var(--spacing)*2)_#222831,0_0_0_calc(var(--spacing)*4)_#f9fcff]" : ""
                }`}
              />
            </motion.li>
          ))}
        </ul>

        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="mt-80 flex h-72 w-213 items-center justify-center rounded-full border border-white bg-white fs-20 leading-none font-bold tracking-[-0.05em] text-ink transition-colors hover:bg-transparent hover:text-white max-md:order-5 max-md:mt-75 max-md:h-101.25 max-md:w-363.75 max-md:fs-37.5"
        >
          Shop Now
        </a>

        {/* 제품 비주얼: 둥실 떠 있는 애니메이션 + 마우스 틸트 + 컬러/모델 전환
            모바일은 피그마처럼 제목과 설명 사이(order-2)에 전체 폭으로 둔다 */}
        <div
          className="absolute top-432 left-643 h-262 w-799 perspective-[1200px] max-md:relative max-md:top-auto max-md:left-auto max-md:order-2 max-md:mt-90 max-md:h-270 max-md:w-full max-md:touch-pan-y"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onPointerDown={onSwipeStart}
          onPointerUp={onSwipeEnd}
          onPointerCancel={() => (swipeStart.current = null)}
        >
          {/* 다른 컬러·모델 이미지 미리 불러오기 */}
          <div aria-hidden className="pointer-events-none absolute size-0 overflow-hidden opacity-0">
            {items
              .flatMap((m) => m.colors)
              .map((c) => (
                <Image key={c.id} src={c.image} alt="" width={860} height={860} sizes="42vw" />
              ))}
          </div>

          <AnimatePresence mode="popLayout" initial={false} custom={change}>
            <motion.div
              key={item.id}
              className="absolute inset-0"
              custom={change}
              variants={visualVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* 그림자 */}
              <motion.div
                className="absolute top-21 left-6 size-full blur-[calc(var(--spacing)*10)] mix-blend-overlay"
                animate={{ scale: [1, 0.94, 1], opacity: [0.5, 0.3, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* brightness-0: 어떤 이미지든 검은 실루엣으로 (밝은 제품 이미지가 흰 번짐으로 보이지 않게) */}
                <Image src={item.shadow} alt="" fill sizes="42vw" className="object-cover brightness-0" />
              </motion.div>

              <motion.div
                className="absolute inset-0"
                style={{ rotateX, rotateY }}
                animate={{ y: [0, -18, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.05 }}
              >
                <Image src={item.image} alt={item.name} fill sizes="42vw" className="object-cover" />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <button
        type="button"
        aria-label="이전 제품"
        onClick={() => goModel(-1)}
        className="absolute top-445 left-109 size-56 cursor-pointer transition-transform hover:-translate-x-6 max-md:hidden"
      >
        <Image src="/images/newin_arrow_prev.svg" alt="" fill unoptimized />
      </button>
      <button
        type="button"
        aria-label="다음 제품"
        onClick={() => goModel(1)}
        className="absolute top-445 left-1755 size-56 cursor-pointer transition-transform hover:translate-x-6 max-md:hidden"
      >
        <Image src="/images/newin_arrow_next.svg" alt="" fill unoptimized />
      </button>
    </section>
  );
}
