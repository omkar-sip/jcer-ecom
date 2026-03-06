'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import type { Product } from '@/types/database'
import type { CategoryId } from '@/lib/constants'
import { useCart } from '@/providers/CartProvider'
import { useToast } from '@/providers/ToastProvider'
import CategoryStrip from '@/components/shop/CategoryStrip'
import ProductGrid from '@/components/shop/ProductGrid'

export default function ShopPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [activeCat, setActiveCat] = useState<CategoryId>('All')
    const [loading, setLoading] = useState(true)
    const { addProduct } = useCart()
    const { fire } = useToast()

    useEffect(() => {
        async function fetchProducts() {
            const supabase = createClient()
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .eq('active', true)
                .order('category_id')
                .order('name')

            if (error) {
                console.error('Failed to fetch products:', error)
                fire('Failed to load products', 'err')
            } else {
                setProducts(data ?? [])
            }
            setLoading(false)
        }
        fetchProducts()
    }, [fire])

    const filtered =
        activeCat === 'All'
            ? products
            : products.filter((p) => p.category_id === activeCat)

    function handleAdd(product: Product, qty: number) {
        addProduct(product, qty)
        fire(`${product.name} added to cart ✓`)
    }

    return (
        <div className="page-pad">
            {/* Hero */}
            <div className="hero">
                <div className="hero-eyebrow">JCER Campus Shop · Online</div>
                <div className="hero-title">
                    Order Smart,<br />
                    <em>Skip the Wait.</em>
                </div>
                <div className="hero-sub">
                    Place stationery or print orders from anywhere on campus. Pick up when
                    it&apos;s ready — no waiting around.
                </div>
                <div className="hero-pills">
                    <div className="hero-pill">⚡ Ready in ~5 min</div>
                    <div className="hero-pill">🆓 No delivery fee</div>
                    <div className="hero-pill">📱 Pay via UPI</div>
                </div>
            </div>

            {/* Category Strip */}
            <CategoryStrip
                activeCategory={activeCat}
                onCategoryChange={setActiveCat}
            />

            {/* Products */}
            <div className="section">
                <div className="row" style={{ marginBottom: 12 }}>
                    <div className="section-heading" style={{ marginBottom: 0 }}>
                        Stationery &amp; Supplies
                    </div>
                    <span className="badge badge-gray">{filtered.length} items</span>
                </div>

                {loading ? (
                    <div className="empty">
                        <div className="empty-icon" style={{ animation: 'pulse 1.5s infinite' }}>⏳</div>
                        <div className="empty-title">Loading products…</div>
                    </div>
                ) : (
                    <ProductGrid products={filtered} onAddToCart={handleAdd} />
                )}
            </div>

            {/* Print CTA */}
            <div className="section" style={{ paddingTop: 0 }}>
                <Link href="/print" style={{ textDecoration: 'none' }}>
                    <div
                        className="card"
                        style={{
                            background: 'linear-gradient(135deg,#E8F5F1,#F0FAF6)',
                            borderColor: 'var(--green-md)',
                            cursor: 'pointer',
                        }}
                    >
                        <div
                            style={{
                                padding: '18px 16px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 14,
                            }}
                        >
                            <div style={{ fontSize: 40 }}>🖨️</div>
                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        fontSize: 15,
                                        fontWeight: 800,
                                        color: 'var(--ink)',
                                        marginBottom: 4,
                                    }}
                                >
                                    Need something printed?
                                </div>
                                <div style={{ fontSize: 13, color: 'var(--ink3)' }}>
                                    Upload PDF, DOCX or image — with custom settings &amp; live
                                    price.
                                </div>
                            </div>
                            <div
                                style={{ fontSize: 20, color: 'var(--green)', flexShrink: 0 }}
                            >
                                →
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    )
}
