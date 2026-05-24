import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();

  const res = await fetch(`${process.env.API_URL}/colorimetria`, {
    method: "POST",
    body: form,
  });

  const text = await res.text();
  return new Response(text, { status: res.status });
}
