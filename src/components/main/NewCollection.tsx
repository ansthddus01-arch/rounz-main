"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState, type PointerEvent } from "react";
import type { NewInItem } from "@/lib/products";

export default function NewCollection({ items }: { items: NewInItem[] }) {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const item = items[active];

  const go = (next: number) => {
    setDir(next >= active ? 1 : -1);
    setActive((next + items.length) % items.length);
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

  return (
    <section aria-labelledby="new-in-title" className="relative overflow-hidden bg-ink px-240 py-120 max-md:px-60 max-md:pb-200">
      <div className="relative w-889 max-md:w-full">
        <div className="flex flex-col gap-24 leading-none">
          <p className="font-[Arial,sans-serif] fs-56 font-bold tracking-[-0.05em] text-point">New In</p>
          <h2 id="new-in-title" className="flex flex-col fs-108 font-black uppercase max-md:fs-96">
            <span className="text-white">public beacon</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={item.model}
                className="text-outline"
                initial={{ opacity: 0, x: 40 * dir }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 * dir }}
                transition={{ duration: 0.4 }}
              >
                {item.model}
              </motion.span>
            </AnimatePresence>
          </h2>
        </div>

        <div className="mt-80 flex flex-col gap-36 text-snow">
          <p className="fs-28 leading-[calc(var(--spacing)*24)] font-bold tracking-[-0.05em] max-md:fs-36 max-md:leading-tight">{item.name}</p>
          <p className="fs-20 leading-[calc(var(--spacing)*24)] font-medium tracking-[-0.05em] max-md:fs-28 max-md:leading-snug">
            문화와 예술을 재해석해 새로운 스타일로
            <br />
            승화한 패션 아이웨어 브랜드입니다.
          </p>
        </div>

        <ul className="mt-40 flex gap-10" aria-label="컬러 선택">
          {items.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={c.swatchLabel}
                aria-pressed={i === active}
                className={`relative block size-30 cursor-pointer rounded-full transition-[box-shadow,transform] hover:scale-110 max-md:size-48 ${
                  i === active ? "shadow-[0_0_0_calc(var(--spacing)*2)_#222831,0_0_0_calc(var(--spacing)*4)_#f9fcff]" : ""
                }`}
              >
                <Image src={c.swatch} alt="" fill unoptimized />
              </button>
            </li>
          ))}
        </ul>

        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="mt-80 flex h-72 w-213 items-center justify-center rounded-full border border-white bg-white fs-20 leading-none font-bold tracking-[-0.05em] text-ink transition-colors hover:bg-transparent hover:text-white max-md:h-100 max-md:w-300 max-md:fs-28"
        >
          Shop Now
        </a>

        {/* 제품 비주얼: 둥실 떠 있는 애니메이션 + 마우스 틸트 + 컬러 전환 */}
        <div
          className="absolute top-432 left-643 h-262 w-799 perspective-[1200px] max-md:top-auto max-md:-bottom-180 max-md:left-auto max-md:right-0 max-md:w-600 max-md:h-200"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={item.id}
              className="absolute inset-0"
              initial={{ opacity: 0, x: 120 * dir, rotate: 8 * dir }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -120 * dir, rotate: -8 * dir }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            >
              {/* 그림자 */}
              <motion.div
                className="absolute top-21 left-6 size-full blur-[calc(var(--spacing)*10)] mix-blend-overlay"
                animate={{ scale: [1, 0.94, 1], opacity: [0.5, 0.3, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image src={item.shadow} alt="" fill sizes="42vw" className="object-cover" />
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
        aria-label="이전 컬렉션"
        onClick={() => go(active - 1)}
        className="absolute top-445 left-109 size-56 cursor-pointer transition-transform hover:-translate-x-6 max-md:top-auto max-md:bottom-60 max-md:left-60 max-md:size-72"
      >
        <Image src="/images/newin_arrow_prev.svg" alt="" fill unoptimized />
      </button>
      <button
        type="button"
        aria-label="다음 컬렉션"
        onClick={() => go(active + 1)}
        className="absolute top-445 left-1755 size-56 cursor-pointer transition-transform hover:translate-x-6 max-md:top-auto max-md:bottom-60 max-md:left-auto max-md:right-60 max-md:size-72"
      >
        <Image src="/images/newin_arrow_next.svg" alt="" fill unoptimized />
      </button>
    </section>
  );
}
