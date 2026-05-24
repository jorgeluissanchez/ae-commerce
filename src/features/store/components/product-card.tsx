'use client'

import { useState } from 'react'
import Image from 'next/image'
import NextLink from 'next/link'
import { Heart } from 'lucide-react'

import { cn } from '@/core/lib/utils'
import { type Product, formatPrice } from '../data/products'

type ProductCardProps = {
  product: Product
  variants: Product[]
}

export function ProductCard({ product: initial, variants }: ProductCardProps) {
  const [active, setActive] = useState(initial)
  const [wishlisted, setWishlisted] = useState(false)

  return (
    <div className="group relative">
      <NextLink href={`/products/${active.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
          <Image
            src={active.modelImage}
            alt={active.name}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </div>
      </NextLink>

      <button
        type="button"
        onClick={() => setWishlisted((w) => !w)}
        className="absolute top-2 right-2 p-1.5 bg-white/80 rounded-full backdrop-blur-sm"
        aria-label="Agregar a favoritos"
      >
        <Heart
          className={cn(
            'size-4 transition-colors',
            wishlisted ? 'fill-black stroke-black' : 'stroke-gray-600',
          )}
        />
      </button>

      <div className="pt-2 px-0.5 space-y-1">
        <p className="text-[11px] font-medium uppercase tracking-wide leading-tight line-clamp-2 text-gray-900">
          {active.name}
        </p>
        <p className="text-sm font-semibold text-gray-900">{formatPrice(active.price)}</p>
        <div className="flex gap-1.5 pt-0.5">
          {variants.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setActive(v)}
              title={v.color}
              className={cn(
                'size-4 rounded-full border transition-all',
                v.colorHex === '#E5E5E5' ? 'border-gray-300' : 'border-transparent',
                active.id === v.id
                  ? 'ring-1 ring-black ring-offset-1'
                  : 'hover:ring-1 hover:ring-gray-400 hover:ring-offset-1',
              )}
              style={{ backgroundColor: v.colorHex }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
