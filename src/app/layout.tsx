import type { Metadata } from "next";
import { Special_Gothic_Expanded_One } from "next/font/google";
import "./globals.css";

const specialGothic = Special_Gothic_Expanded_One({
  variable: "--font-special-gothic",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "홈 | ROUNZ",
  description: "AI 얼굴형 분석과 가상피팅으로 나에게 꼭 맞는 안경을 찾는 아이웨어 커머스, 라운즈",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={specialGothic.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
