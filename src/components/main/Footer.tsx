import Image from "next/image";
import Link from "next/link";

const COLUMNS = [
  { title: "Services", links: ["라운즈앱 (ROUNZ App)", "라운즈 해외 (ROUNZ Global)", "라운즈 파트너스 (ROUNZ Partners)"] },
  { title: "Legal", links: ["고객센터 (Customer Center)", "개인정보처리방침 (Privacy Policy)", "이용약관 (Terms of Use)"] },
  { title: "Business", links: ["글라스박스 (Glassbox)", "가맹문의 (Franchise Inquiry)"] },
];

const SOCIALS = [
  { label: "카카오", src: "/images/social_kakao.png", icon: false, bg: "" },
  { label: "네이버", src: "/images/social_naver.svg", icon: true, size: "size-18" },
  { label: "구글", src: "/images/social_google.svg", icon: true, size: "size-20" },
  { label: "애플", src: "/images/social_apple.png", icon: false, bg: "" },
];

export default function Footer() {
  return (
    <footer className="bg-snow px-240 pt-74 pb-74 max-md:px-60 max-md:py-100">
      <div className="flex justify-between gap-20 border-b border-ink/15 pb-21 max-md:flex-col max-md:gap-80 max-md:pb-60">
        <div className="w-345">
          <p className="fs-36 leading-none font-black text-main max-md:fs-56">ROUNZ</p>
          <p className="mt-6 fs-10 leading-[calc(var(--spacing)*12)] tracking-[0.3em] text-ink uppercase max-md:fs-16">Optical Clarity</p>
        </div>

        <div className="flex w-710 gap-24 max-md:w-full max-md:flex-wrap max-md:gap-60">
          {COLUMNS.map((col) => (
            <div key={col.title} className="w-221 max-md:w-auto">
              <h3 className="fs-20 leading-[calc(var(--spacing)*24)] font-bold tracking-[-0.05em] text-ink max-md:fs-30">{col.title}</h3>
              <ul className="mt-24 flex flex-col gap-12">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="fs-14 leading-[calc(var(--spacing)*24)] tracking-[-0.03em] text-ink/80 transition-colors hover:text-point max-md:fs-22">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex w-345 flex-col items-end gap-24 max-md:w-full max-md:items-start">
          <div className="flex flex-col items-end leading-[calc(var(--spacing)*24)] max-md:items-start">
            <p className="fs-11 font-semibold tracking-[0.15em] text-ink/60 uppercase max-md:fs-18">Customer Center</p>
            <p className="fs-28 leading-[calc(var(--spacing)*48)] font-semibold text-ink max-md:fs-44">1600-0000</p>
            <p className="fs-14 text-ink max-md:fs-22">support@rounz.com</p>
          </div>
          <ul className="flex gap-24">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <Link
                  href="#"
                  aria-label={`${s.label} 로그인`}
                  className={`relative flex size-48 items-center justify-center overflow-hidden rounded-full transition-transform hover:-translate-y-4 max-md:size-72 ${
                    s.icon ? "border border-ink/10 bg-white" : ""
                  }`}
                >
                  {s.icon ? (
                    <span className={`relative ${s.size}`}>
                      <Image src={s.src} alt="" fill unoptimized />
                    </span>
                  ) : (
                    <Image src={s.src} alt="" fill sizes="48px" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex items-end justify-between gap-24 pt-40 max-md:flex-col max-md:items-start">
        <div className="flex flex-col gap-24">
          <p className="flex flex-wrap items-center gap-12 fs-13 leading-[calc(var(--spacing)*24)] text-ink/80 max-md:fs-20">
            <strong className="fs-16 font-bold tracking-[-0.05em] text-ink max-md:fs-24">(주)라운즈 ROUNZ 사업자정보</strong>
            <Link href="#" className="hover:text-point">사업자정보확인</Link>
            <span aria-hidden className="text-ink/30">|</span>
            <Link href="#" className="hover:text-point">라운즈 플래그십 스토어</Link>
            <span aria-hidden className="text-ink/30">|</span>
            <Link href="#" className="hover:text-point">라운즈 파트너 안경원</Link>
          </p>
          <p className="max-w-896 fs-13 leading-[calc(var(--spacing)*24)] text-ink/60 max-md:max-w-none max-md:fs-20">
            주소: 서울특별시 서초구 강남대로 123, 4층 | 대표이사: 김라운 | 사업자등록번호: 000-00-00000 | 통신판매업신고: 제2023-서울서초-0000호 |
            개인정보관리책임자: 박안경
            <br />
            COPYRIGHT © ROUNZ CO., LTD. ALL RIGHTS RESERVED.
          </p>
        </div>
        <button type="button" className="flex cursor-pointer items-center gap-8 fs-13 leading-[calc(var(--spacing)*24)] font-bold text-ink max-md:fs-20">
          <span className="relative h-16 w-14">
            <Image src="/images/icon_globe.svg" alt="" fill unoptimized />
          </span>
          KOREA (KRW)
        </button>
      </div>
    </footer>
  );
}
