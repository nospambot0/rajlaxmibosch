import { NextRequest, NextResponse } from "next/server";

export const revalidate = 3600;

type DecureProduct = {
  title?: string;
  handle?: string;
  images?: Array<string | { src?: string }>;
};

let cachedProducts: DecureProduct[] | null = null;
let cachedAt = 0;

async function getDecureProducts(): Promise<DecureProduct[]> {
  if (cachedProducts && Date.now() - cachedAt < 60 * 60 * 1000) return cachedProducts;
  const response = await fetch("https://decure.in/collections/bosch/products.json?limit=250", {
    headers: { "User-Agent": "RajlaxmiBoschCatalogue/1.0" },
    next: { revalidate: 3600 },
  });
  if (!response.ok) throw new Error(`Decure catalogue request failed: ${response.status}`);
  const payload = await response.json() as { products?: DecureProduct[] };
  cachedProducts = Array.isArray(payload.products) ? payload.products : [];
  cachedAt = Date.now();
  return cachedProducts;
}

export async function GET(request: NextRequest) {
  const model = (request.nextUrl.searchParams.get("model") || "").trim().toUpperCase();
  if (!/^[A-Z0-9]{5,20}$/.test(model)) {
    return NextResponse.json({ error: "A valid exact Bosch model is required." }, { status: 400 });
  }

  try {
    const products = await getDecureProducts();
    const exact = products.find((product) => {
      const title = (product.title || "").toUpperCase();
      const handle = (product.handle || "").toUpperCase();
      return title.includes(model) || handle.includes(model);
    });
    const image = exact?.images?.map((item) => typeof item === "string" ? item : item.src || "").find(Boolean)\n      || (model === "CMC36K23VI" ? "https://cdn1.smartprix.com/rx-iSMDsCyI6-w420-h420/bosch-max-flex-cmc36.webp" : null);
    if (!image || !/^https:\/\//i.test(image)) {
      return NextResponse.json({ error: `No exact-model image found for ${model} on Decure or the verified Smartprix fallback.` }, { status: 404 });
    }
    return NextResponse.redirect(image, 302);
  } catch {
    return NextResponse.json({ error: "Decure product images are temporarily unavailable." }, { status: 502 });
  }
}
