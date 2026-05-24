"use client";

import { Upload } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { cn } from "@/core/lib/utils";
import { AnnouncementBar } from "@/features/store/components/announcement-bar";
import { StoreHeader } from "@/features/store/components/store-header";
import { formatPrice, type Product } from "@/features/store/data/products";

type ApiGarment = {
  id: string;
  name: string;
  color: string;
  colorimetry: { subtono: string; };
  images: string[];
  sizes_stock: { size: string; stock: number }[];
};

const PLACEHOLDERS = [
  "/imagenes/camisa-carga-1.png",
  "/imagenes/camisa-carga-2.png",
  "/imagenes/camisa-carga-1.png",
  "/imagenes/camisa-carga-2.png",
];

function toProduct(g: ApiGarment): Product {
  return {
    id: g.id,
    name: g.name,
    price: 0,
    modelImage: g.images[0] ?? "",
    productImage: g.images[0] ?? "",
    color: g.color,
    colorHex: "#1A1A1A",
    sizes: g.sizes_stock.map((s) => s.size),
  };
}

const isLocal = (src: string) => src.startsWith("/");

export default function Home() {
  const [selected, setSelected] = useState<Product | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Product[] | null>(null);
  const inputId = "photo-upload";
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreviewUrl(URL.createObjectURL(file));
    setIsLoading(true);
    setSelected(null);
    setProducts(null);

    try {
      const form = new FormData();
      form.append("image", file);
      const colorRes = await fetch("/api/colorimetria", {
        method: "POST",
        body: form,
      });
      const raw = await colorRes.json();
      const subtono: string = raw?.subtono ?? String(raw);

      const params = new URLSearchParams({
        category: "camisetas",
        gender: "hombre",
        colorimetry: subtono,
      });
      const garmentsRes = await fetch(`/api/garments?${params}`);
      const data = await garmentsRes.json();
      const fetched = ((data.items ?? []) as ApiGarment[]).map(toProduct);
      setProducts(fetched);
    } catch {
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const coverSrc = selected?.modelImage ?? previewUrl;

  return (
    <div className="min-h-screen bg-white">
      <AnnouncementBar />
      <StoreHeader />
      <main className="px-4 pt-5 max-w-md mx-auto">
        {/* Title */}
        <div className="mb-3">
          {selected ? (
            <>
              <h1 className="text-xl font-bold uppercase leading-tight tracking-tight">
                {selected.name}
              </h1>
              {selected.price > 0 && (
                <p className="text-sm mt-1 text-gray-800">
                  {formatPrice(selected.price)}
                </p>
              )}
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold uppercase leading-tight tracking-tight">
                PERSONALIZATE A TU MANERA
              </h1>
              <p className="text-[11px] uppercase tracking-widest mt-1 text-gray-500">
                TOMAR FOTO
              </p>
            </>
          )}
        </div>

        {/* Cover / upload area */}
        <label
          htmlFor={inputId}
          className={cn(
            "relative w-full overflow-hidden block cursor-pointer",
            !coverSrc &&
              "border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center gap-3",
          )}
          style={{ aspectRatio: "3/4" }}
        >
          {coverSrc ? (
            <>
              <Image
                src={coverSrc}
                alt={selected?.name ?? "Tu foto"}
                fill
                unoptimized={!isLocal(coverSrc)}
                className="object-contain"
                priority
                sizes="(max-width: 448px) calc(100vw - 32px), 416px"
              />
              {isLoading && (
                <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                  <div className="w-7 h-7 border-2 border-black border-t-transparent rounded-full animate-spin" />
                </div>
              )}
            </>
          ) : isLoading ? (
            <div className="w-7 h-7 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Upload className="size-8 text-gray-400" />
              <p className="text-xs text-gray-400 uppercase tracking-wider">
                Subir foto
              </p>
            </>
          )}
        </label>

        <input
          ref={fileInputRef}
          id={inputId}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
        />

        {/* Shirt thumbnails */}
        <div className="grid grid-cols-4 gap-2 py-4">
          {products === null ? (
            // Placeholders no interactivos mientras no se haya subido foto
            PLACEHOLDERS.map((src, i) => (
              <div
                key={`placeholder-${
                  // biome-ignore lint/suspicious/noArrayIndexKey: static placeholders
                  i
                }`}
                className="relative w-full aspect-square bg-white border-2 border-gray-100 overflow-hidden"
              >
                <Image
                  src={src}
                  alt="placeholder"
                  fill
                  className="object-contain p-1 opacity-40"
                  sizes="25vw"
                />
              </div>
            ))
          ) : products.length === 0 ? (
            <p className="col-span-4 text-center text-xs text-gray-400 py-4">
              No se encontraron resultados
            </p>
          ) : (
            products.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() =>
                  setSelected((prev) => (prev?.id === p.id ? null : p))
                }
                className="w-full"
              >
                <div
                  className={cn(
                    "relative w-full aspect-square bg-white border-2 overflow-hidden transition-colors",
                    selected?.id === p.id
                      ? "border-black"
                      : "border-gray-100 hover:border-gray-400",
                  )}
                >
                  {p.productImage && (
                    <Image
                      src={p.productImage}
                      alt={p.color}
                      fill
                      unoptimized={!isLocal(p.productImage)}
                      className="object-contain p-1"
                      sizes="25vw"
                    />
                  )}
                </div>
              </button>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
