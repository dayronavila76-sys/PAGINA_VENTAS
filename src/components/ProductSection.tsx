import { ProductCard } from './ProductCard'
import { type Category } from '@/data/products'

type Props = {
  category: Category
  index: number
}

export function ProductSection({ category, index }: Props) {
  const isEven = index % 2 === 0

  return (
    <section
      id={category.id}
      className={`py-20 px-6 ${isEven ? 'bg-white' : 'bg-zinc-50'}`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 pb-7 border-b border-zinc-200">
          <div>
            <span className="text-[10px] tracking-[0.4em] text-zinc-400 uppercase mb-3 block">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-zinc-900 tracking-tight">
              {category.label}
            </h2>
          </div>
          <p className="max-w-xs text-zinc-500 text-sm leading-relaxed md:text-right">
            {category.description}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {category.products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
