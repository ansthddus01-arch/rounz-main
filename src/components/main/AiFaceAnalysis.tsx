"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

/**
 * 영상(12.7초) 장면에 맞춘 문구
 * - start: 해당 장면이 시작되는 영상 시간(초)
 */
const STEPS = [
  {
    start: 0, // 얼굴 스캔 → 분석 완료
    title: "01 얼굴형 분석",
    desc: ["얼굴 특징과 비율을 분석해", "나에게 맞는 스타일을 찾아요."],
  },
  {
    start: 6.2, // 타원형 얼굴 분석 결과
    title: "02 AI 추천",
    desc: ["분석한 얼굴 특징을 바탕으로", "어울리는 안경을 추천해요."],
  },
  {
    start: 9.4, // 추천 프레임 → 써보기
    title: "03 가상피팅",
    desc: ["추천 안경을 화면에서", "자연스럽게 미리 착용해봐요."],
  },
];

function getStepIndex(time: number) {
  let index = 0;
  STEPS.forEach((step, i) => {
    if (time >= step.start) index = i;
  });
  return index;
}

export default function AiFaceAnalysis() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [step, setStep] = useState(0);

  const syncStep = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = getStepIndex(video.currentTime);
    setStep((prev) => (prev === next ? prev : next));
  };

  const current = STEPS[step];

  return (
    <section
      id="ai-face-analysis"
      aria-labelledby="ai-face-analysis-title"
      className="relative h-1127 overflow-hidden bg-[linear-gradient(rgba(249,252,255,0.2),rgba(249,252,255,0.2)),linear-gradient(rgba(255,255,255,0.5),rgba(255,255,255,0.5)),linear-gradient(#bababa,#bababa)] max-md:h-auto max-md:py-120"
    >
      {/* 배경 블러 / 라인 */}
      <Image src="/images/ai_blur1.svg" alt="" width={1987} height={1280} unoptimized className="pointer-events-none absolute -top-409 -left-100 h-1480 w-2187 max-w-none" />
      <Image src="/images/ai_blur2.svg" alt="" width={1987} height={1280} unoptimized className="pointer-events-none absolute -top-239 -left-200 h-1680 w-2387 max-w-none" />
      <Image src="/images/ai_line_left.svg" alt="" width={337} height={266} unoptimized className="pointer-events-none absolute top-1 left-0 h-266 w-337" />
      <Image src="/images/ai_line_right.svg" alt="" width={452} height={302} unoptimized className="pointer-events-none absolute top-826 left-1469 h-302 w-452" />

      <div className="absolute top-1/2 left-467 flex -translate-y-1/2 items-center gap-194 max-md:static max-md:translate-y-0 max-md:flex-col max-md:gap-100">
        {/* 휴대폰: 얼굴형 분석 영상 + 프레임(#BABABA) */}
        <motion.div
          className="relative h-916 w-439"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span aria-hidden className="absolute inset-x-2 inset-y-4 radius-60 shadow-[0_0_0_calc(var(--spacing)*6)_var(--color-frame),0_30px_60px_rgba(34,40,49,0.25)]" />
          <video
            ref={videoRef}
            className="relative block size-full object-cover [clip-path:inset(calc(var(--spacing)*4)_calc(var(--spacing)*2)_round_calc(var(--spacing)*60))]"
            muted
            autoPlay
            playsInline
            loop
            preload="auto"
            poster="/images/ai_phone.png"
            aria-label="AI 얼굴형 분석 시연 영상"
            onTimeUpdate={syncStep}
            onSeeked={syncStep}
          >
            <source src="/videos/ai_face.mp4" type="video/mp4" />
          </video>
        </motion.div>

        {/* 영상 장면에 맞춰 01 → 02 → 03 문구 전환 */}
        <div className="w-501 max-md:w-auto max-md:text-center" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.title}
              className="flex flex-col gap-75 max-md:items-center"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="flex flex-col gap-18 leading-none">
                <p className="fs-33 font-bold text-point capitalize">Experience</p>
                <h2 id="ai-face-analysis-title" className="fs-80 font-black whitespace-nowrap text-ink uppercase">
                  {current.title}
                </h2>
              </div>
              <p className="fs-40 leading-[1.5] font-bold tracking-[-0.05em] text-ink">
                {current.desc[0]}
                <br />
                {current.desc[1]}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
