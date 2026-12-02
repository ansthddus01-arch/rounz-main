import { readFile } from "node:fs/promises";
import path from "node:path";

/** src/data/products.json(기존 프로젝트 data.json) 원본 형태 */
type RawProduct = {
  productId: string;
  url: string;
  name: string;
  salePrice: string;
  originalPrice: string;
  discountRate: string;
  isSoldOut: boolean;
  brand: string;
  mainImage: string;
  thumbImgs?: string[];
};

export type Product = {
  id: string;
  brand: string;
  name: string;
  url: string;
  salePrice: number;
  originalPrice: number;
  discountRate: number;
  image: string;
  /** 호버 시 보여줄 다른 구도 이미지 */
  hoverImage: string;
};

export type OnlyRounzTab = {
  key: string;
  label: string;
  products: Product[];
};

/** 신제품 한 컬러 (= 상품 하나) */
export type NewInColor = {
  id: string;
  /** c1, c2 … 제목에 "melt c3" 처럼 붙음 */
  code: string;
  name: string;
  url: string;
  /** 스와치 배경 (CSS background 값: 단색 또는 하바나 같은 그라데이션) */
  swatch: string;
  swatchLabel: string;
  image: string;
  shadow: string;
};

/** 신제품 한 모델 - 좌우 화살표로 넘기는 단위 */
export type NewInModel = {
  model: string;
  colors: NewInColor[];
  /** 처음 보여줄 컬러 index */
  defaultColor: number;
};

export type MainData = {
  onlyRounz: OnlyRounzTab[];
  newIn: NewInModel[];
};

function toProduct(p: RawProduct): Product {
  const hover = p.thumbImgs?.find((src) => src !== p.mainImage) ?? p.mainImage;
  return {
    id: p.productId,
    brand: p.brand,
    name: p.name,
    url: p.url,
    salePrice: Number(p.salePrice) || 0,
    originalPrice: Number(p.originalPrice) || 0,
    discountRate: Number(p.discountRate) || 0,
    image: p.mainImage,
    hoverImage: hover,
  };
}

function pickByBrand(all: RawProduct[], brand: string, count: number) {
  return all
    .filter(
      (p) =>
        p.brand === brand &&
        !p.isSoldOut &&
        Number(p.discountRate) > 0 &&
        (p.thumbImgs?.length ?? 0) >= 2,
    )
    .slice(0, count)
    .map(toProduct);
}

export async function getMainData(): Promise<MainData> {
  "use cache";

  const file = path.join(process.cwd(), "src/data/products.json");
  const all: RawProduct[] = JSON.parse(await readFile(file, "utf8"));
  const byId = new Map(all.map((p) => [p.productId, p]));
  const take = (ids: string[]) =>
    ids.flatMap((id) => {
      const p = byId.get(id);
      return p ? [toProduct(p)] : [];
    });

  // 피그마에 배치된 STYLE:WORK 3종
  const styleWork = take(["3023958", "3023960", "3023962"]);

  const onlyRounz: OnlyRounzTab[] = [
    { key: "basic", label: "rounz basic", products: pickByBrand(all, "ROUNZ BASIC", 3) },
    { key: "stylework", label: "style:work", products: styleWork },
    { key: "standard", label: "rounz standard", products: pickByBrand(all, "ROUNZ STANDARD", 3) },
  ];

  // 신제품: PUBLIC BEACON 최신 모델 - 이미지는 각 상품의 비스듬한 컷(_01)에서 배경을 지운 것
  const color = (
    id: string,
    code: string,
    swatch: string,
    swatchLabel: string,
    image: string,
    shadow = image,
  ): NewInColor => {
    const p = byId.get(id);
    return { id, code, name: p?.name ?? "", url: p?.url ?? "#", swatch, swatchLabel, image, shadow };
  };
  const HAVANA = "radial-gradient(circle at 30% 30%, #8a5a36 0 20%, #3b2418 21% 45%, #6b4129 46% 70%, #2a1810 71%)";

  const newIn: NewInModel[] = [
    {
      model: "melt",
      defaultColor: 0, // 피그마: MELT C3
      colors: [
        color("3025698", "c3", "#D4CCCA", "밀키베이지", "/images/newin_melt_c3_v3.png", "/images/newin_melt_c3_shadow.png"),
        color("3025696", "c1", "#1d1d1d", "블랙", "/images/newin_melt_c1_v3.png"),
        color("3025697", "c2", HAVANA, "다크하바나", "/images/newin_melt_c2_v3.png"),
      ],
    },
    {
      model: "tie",
      defaultColor: 0,
      colors: [
        color("3025689", "c1", "#1d1d1d", "블랙", "/images/newin_tie_c1_v4.png"),
        color("3025690", "c2", HAVANA, "다크하바나", "/images/newin_tie_c2_v4.png"),
        color("3025691", "c3", "radial-gradient(circle at 30% 30%, #c98a4f 0 25%, #7a2e22 26% 55%, #e0b989 56%)", "버건디", "/images/newin_tie_c3_v4.png"),
        color("3025692", "c4", "#a88a3c", "브라운", "/images/newin_tie_c4_v4.png"),
      ],
    },
  ];

  return { onlyRounz, newIn };
}
