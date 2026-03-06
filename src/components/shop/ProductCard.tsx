'use client'

import { useState } from 'react'
import type { Product } from '@/types/database'

interface ProductCardProps {
    product: Product
    onAdd: (product: Product, qty: number) => void
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
    const [qty, setQty] = useState(1)

    return (
        <div className="card product-card">
            <div className="product-card-img" style={{ background: product.bg_color }}>
                {product.icon}
            </div>
            <div className="product-card-body">
                <div className="product-card-cat">{product.category_id}</div>
                <div className="product-card-name">{product.name}</div>
                <div className="product-card-price">₹{product.price}</div>
                <div className="product-card-stock">{product.stock} in stock</div>
                <div className="qty-ctrl">
                    <button
                        className="qty-btn"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                    >
                        −
                    </button>
                    <span className="qty-num">{qty}</span>
                    <button
                        className="qty-btn"
                        onClick={() => setQty((q) => q + 1)}
                    >
                        +
                    </button>
                    <button
                        className="btn btn-primary btn-sm"
                        style={{ marginLeft: 'auto' }}
                        onClick={() => {
                            onAdd(product, qty)
                            setQty(1)
                        }}
                    >
                        Add
                    </button>
                </div>
            </div>
        </div>
    )
}
