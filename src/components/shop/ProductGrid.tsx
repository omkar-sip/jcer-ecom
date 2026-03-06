'use client'

import type { Product } from '@/types/database'
import ProductCard from './ProductCard'

interface ProductGridProps {
    products: Product[]
    onAddToCart: (product: Product, qty: number) => void
}

export default function ProductGrid({ products, onAddToCart }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="empty">
                <div className="empty-icon">📦</div>
                <div className="empty-title">No products found</div>
                <div className="empty-sub">Try selecting a different category.</div>
            </div>
        )
    }

    return (
        <div className="product-grid">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onAdd={onAddToCart}
                />
            ))}
        </div>
    )
}
