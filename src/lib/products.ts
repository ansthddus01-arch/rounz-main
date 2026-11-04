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

export type NewInItem = {
  id: string;
  model: string;
  name: string;
  url: string;
  swatch: string;
  swatchLabel: string;
  image: string;
  shadow: string;
};

export type MainData = {
  onlyRounz: OnlyRounzTab[];
  newIn: NewInItem[];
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

  const melt = (id: string) => byId.get(id);
  const c3 = melt("3025698");
  const c1 = melt("3025696");

  const newIn: NewInItem[] = [
    {
      id: "3025698",
      model: "melt c3",
      name: c3?.name ?? "밀키베이지&로즈골드 MELT C3 퍼블릭비컨 멜트 선글라스",
      url: c3?.url ?? "#",
      swatch: "/images/newin_color_beige.svg",
      swatchLabel: "밀키베이지",
      image: "/images/newin_melt_c3.png",
      shadow: "/images/newin_melt_c3_shadow.png",
    },
    {
      id: "3025696",
      model: "melt c1",
      name: c1?.name ?? "블랙 MELT C1 퍼블릭비컨 멜트 선글라스",
      url: c1?.url ?? "#",
      swatch: "/images/newin_color_black.svg",
      swatchLabel: "블랙",
      image: "/images/newin_melt_c1.png",
      shadow: "/images/newin_melt_c1.png",
    },
  ];

  return { onlyRounz, newIn };
}
