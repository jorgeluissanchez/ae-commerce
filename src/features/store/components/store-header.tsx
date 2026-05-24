import Image from 'next/image'
import NextLink from 'next/link'
import { Heart, Search, ShoppingBag, User } from 'lucide-react'

export function StoreHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="flex items-center justify-between px-4 py-3">
        <NextLink href="/" className="flex items-center">
          <Image
            src="/imagenes/logo.svg"
            alt="Logo"
            width={48}
            height={30}
            className="h-8 w-auto"
            priority
          />
        </NextLink>
        <div className="flex items-center gap-3">
          <button type="button" className="p-1 hover:opacity-60 transition-opacity" aria-label="Buscar">
            <Search className="size-5" />
          </button>
          <button type="button" className="p-1 hover:opacity-60 transition-opacity" aria-label="Mi cuenta">
            <User className="size-5" />
          </button>
          <button type="button" className="p-1 hover:opacity-60 transition-opacity" aria-label="Favoritos">
            <Heart className="size-5" />
          </button>
          <button type="button" className="p-1 hover:opacity-60 transition-opacity" aria-label="Bolsa de compras">
            <ShoppingBag className="size-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
