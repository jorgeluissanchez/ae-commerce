import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const incoming = await req.formData();
  const personImageUrl = incoming.get("person_image_url") as string;
  const productImageUrl = incoming.get("product_image_url") as string;

  // Fetch product image server-side to avoid CORS from client
  const imgRes = await fetch(productImageUrl);
  const imgBlob = await imgRes.blob();

  const form = new FormData();
  form.append("person_image_url", personImageUrl);
  form.append("product_image", imgBlob, "product.jpg");

  const res = await fetch(`${process.env.API_URL}/generate-single`, {
    method: "POST",
    body: form,
  });
  const text = await res.text();
  return new Response(text, { status: res.status });
}
