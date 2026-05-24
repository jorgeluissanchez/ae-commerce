"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/core/lib/utils";
import { AnnouncementBar } from "@/features/store/components/announcement-bar";
import { StoreHeader } from "@/features/store/components/store-header";
import {
  formatPrice,
  type Product,
  products,
} from "@/features/store/data/products";

export default function Home() {
  const [selected, setSelected] = useState<Product | null>(null);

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
              <p className="text-sm mt-1 text-gray-800">
                {formatPrice(selected.price)}
              </p>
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

        {/* Cover area */}
        <div
          className={cn(
            "relative w-full overflow-hidden",
            !selected && "border-2 border-dashed border-gray-300 bg-gray-50",
          )}
          style={{ aspectRatio: "3/4" }}
        >
          {selected && (
            <Image
              src={selected.modelImage}
              alt={selected.name}
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 448px) calc(100vw - 32px), 416px"
            />
          )}
        </div>

        {/* Shirt thumbnails — grid 4 cols */}
        <div className="grid grid-cols-4 gap-2 py-4">
          {products.map((p) => (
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
                <Image
                  src={p.productImage}
                  alt={p.color}
                  fill
                  className="object-contain p-1"
                  sizes="25vw"
                />
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
