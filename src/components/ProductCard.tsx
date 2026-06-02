import Image from 'next/image'
import { ImageIcon, ShoppingBag } from 'lucide-react'
import { getWhatsAppUrl, type Product } from '@/data/products'

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) {
    return (
      <span className="inline-block px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-zinc-200 text-zinc-400">
        Agotado
      </span>
    )
  }
  if (stock <= 4) {
    return (
      <span className="inline-block px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-zinc-900 text-white">
        Últimas {stock} unidades
      </span>
    )
  }
  if (stock <= 9) {
    return (
      <span className="inline-block px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-zinc-200 text-zinc-600">
        Stock limitado
      </span>
    )
  }
  return (
    <span className="inline-block px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-zinc-100 text-zinc-400">
      Disponible
    </span>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const whatsappUrl = getWhatsAppUrl(product.name, product.price)
  const isOutOfStock = product.stock === 0

  return (
    <article className="group flex flex-col">
      {/* Image — replace imageSrc: null with '/images/nombre.jpg' when tengas la foto */}
      <div className="relative w-full aspect-[3/4] bg-zinc-100 overflow-hidden mb-4">
        {product.imageSrc ? (
          <Image
            src={product.imageSrc}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-zinc-100 group-hover:bg-zinc-200 transition-colors duration-300">
            <ImageIcon size={28} className="text-zinc-300" strokeWidth={1} />
            <span className="text-zinc-400 text-[9px] tracking-[0.3em] uppercase">
              Imagen próximamente
            </span>
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="text-zinc-400 text-[10px] tracking-[0.3em] uppercase">Agotado</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col gap-2.5 flex-1">
        <StockBadge stock={product.stock} />
        <h3 className="text-sm font-medium text-zinc-900 leading-snug">{product.name}</h3>
        <p className="text-base font-semibold text-zinc-900">S/. {product.price}.00</p>

        <a
          href={isOutOfStock ? undefined : whatsappUrl}
          target={isOutOfStock ? undefined : '_blank'}
          rel="noopener noreferrer"
          aria-disabled={isOutOfStock}
          className={`mt-1 flex items-center justify-center gap-2 py-3 text-[10px] tracking-[0.28em] uppercase font-medium transition-all duration-200 ${
            isOutOfStock
              ? 'bg-zinc-100 text-zinc-300 cursor-not-allowed pointer-events-none'
              : 'bg-zinc-900 text-white hover:bg-zinc-700'
          }`}
        >
          <ShoppingBag size={12} />
          Consultar
        </a>
      </div>
    </article>
  )
}
