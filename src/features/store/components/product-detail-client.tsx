'use client'

import { useState } from 'react'
import Image from 'next/image'
import NextLink from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Heart, Share2 } from 'lucide-react'

import { cn } from '@/core/lib/utils'
import { type Product, formatPrice } from '../data/products'

type ProductDetailClientProps = {
  product: Product
  variants: Product[]
}

export function ProductDetailClient({ product, variants }: ProductDetailClientProps) {
  const router = useRouter()
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [wishlisted, setWishlisted] = useState(false)
  const [activeImage, setActiveImage] = useState<'model' | 'product'>('model')

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Images */}
      <div className="relative">
        <div className="relative aspect-[3/4] bg-gray-50">
          <Image
            src={activeImage === 'model' ? product.modelImage : product.productImage}
            alt={product.name}
            fill
            className="object-cover object-top"
            priority
            sizes="100vw"
          />
        </div>

        {/* Back button */}
        <button
          type="button"
          onClick={() => router.back()}
          className="absolute top-4 left-4 p-2 bg-white/80 rounded-full backdrop-blur-sm"
          aria-label="Volver"
        >
          <ArrowLeft className="size-5" />
        </button>

        {/* Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setWishlisted((w) => !w)}
            className="p-2 bg-white/80 rounded-full backdrop-blur-sm"
            aria-label="Agregar a favoritos"
          >
            <Heart
              className={cn(
                'size-5 transition-colors',
                wishlisted ? 'fill-black stroke-black' : 'stroke-gray-700',
              )}
            />
          </button>
          <button
            type="button"
            className="p-2 bg-white/80 rounded-full backdrop-blur-sm"
            aria-label="Compartir"
          >
            <Share2 className="size-5 stroke-gray-700" />
          </button>
        </div>

        {/* Image thumbnails */}
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          <button
            type="button"
            onClick={() => setActiveImage('model')}
            className={cn(
              'size-12 border-2 overflow-hidden rounded-sm transition-all',
              activeImage === 'model' ? 'border-black' : 'border-white/80',
            )}
          >
            <div className="relative size-full">
              <Image
                src={product.modelImage}
                alt="Vista modelo"
                fill
                className="object-cover object-top"
                sizes="48px"
              />
            </div>
          </button>
          <button
            type="button"
            onClick={() => setActiveImage('product')}
            className={cn(
              'size-12 border-2 overflow-hidden rounded-sm transition-all bg-white',
              activeImage === 'product' ? 'border-black' : 'border-white/80',
            )}
          >
            <div className="relative size-full">
              <Image
                src={product.productImage}
                alt="Vista producto"
                fill
                className="object-contain p-0.5"
                sizes="48px"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="px-4 pt-4 space-y-4">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-gray-500 mb-1">{product.color}</p>
          <h1 className="text-sm font-medium uppercase tracking-wide leading-snug">
            {product.name}
          </h1>
          <p className="text-lg font-semibold mt-1">{formatPrice(product.price)}</p>
        </div>

        {/* Color selector */}
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-2">Color</p>
          <div className="flex gap-2">
            {variants.map((v) => (
              <NextLink key={v.id} href={`/products/${v.id}`}>
                <button
                  type="button"
                  title={v.color}
                  className={cn(
                    'size-6 rounded-full border transition-all',
                    v.colorHex === '#E5E5E5' ? 'border-gray-300' : 'border-transparent',
                    v.id === product.id
                      ? 'ring-1 ring-black ring-offset-2'
                      : 'hover:ring-1 hover:ring-gray-400 hover:ring-offset-1',
                  )}
                  style={{ backgroundColor: v.colorHex }}
                />
              </NextLink>
            ))}
          </div>
        </div>

        {/* Size selector */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs uppercase tracking-wider text-gray-500">Talla</p>
            <button type="button" className="text-xs uppercase tracking-wider underline text-gray-500">
              Guía de tallas
            </button>
          </div>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={cn(
                  'min-w-[42px] h-10 px-2 text-xs border transition-all uppercase',
                  selectedSize === size
                    ? 'border-black bg-black text-white'
                    : 'border-gray-200 text-gray-800 hover:border-gray-400',
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Add to bag — fixed bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100">
        <button
          type="button"
          className="w-full h-12 bg-black text-white text-sm font-medium uppercase tracking-widest hover:bg-gray-900 transition-colors disabled:opacity-40"
          disabled={!selectedSize}
        >
          {selectedSize ? 'AGREGAR A LA BOLSA' : 'SELECCIONA UNA TALLA'}
        </button>
      </div>
    </div>
  )
}
