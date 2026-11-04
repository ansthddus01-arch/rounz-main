import Image from "next/image";
import Link from "next/link";

const NAV = ["쇼핑", "브랜드", "ai 피팅", "스토어", "이벤트", "고객지원"];

const ICONS = [
  { src: "/images/icon_favorite.svg", label: "찜" },
  { src: "/images/icon_search.svg", label: "검색" },
  { src: "/images/icon_bag.svg", label: "장바구니" },
  { src: "/images/icon_person.svg", label: "마이페이지" },
];

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between p-40 drop-shadow-[0_0_5px_rgba(48,134,255,0.5)] max-md:px-40 max-md:py-48">
      <h1 className="w-223 fs-40 font-black leading-[0.9] text-white max-md:fs-56">
        <Link href="/">ROUNZ</Link>
      </h1>

      <nav aria-label="주요 메뉴" className="max-md:hidden">
        <ul className="flex items-center gap-100 fs-16 font-semibold tracking-[-0.05em] text-white uppercase">
          {NAV.map((item) => (
            <li key={item}>
              <Link href="#" className="leading-none transition-opacity hover:opacity-70">
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="flex items-center gap-30 max-md:gap-40">
        {ICONS.map((icon) => (
          <li key={icon.label}>
            <Link href="#" aria-label={icon.label} className="relative block size-20 max-md:size-40">
              <Image src={icon.src} alt="" fill unoptimized />
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
}
