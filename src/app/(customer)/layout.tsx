'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useCart } from '@/providers/CartProvider'
import CartSheet from '@/components/cart/CartSheet'

export default function CustomerLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const router = useRouter()
    const { cartQty } = useCart()
    const [cartOpen, setCartOpen] = useState(false)

    const tabs = [
        { key: 'shop', href: '/shop', icon: '🏪', label: 'Shop' },
        { key: 'print', href: '/print', icon: '🖨️', label: 'Print' },
        { key: 'orders', href: '/orders', icon: '📦', label: 'My Orders' },
    ]

    return (
        <div>
            {/* Top Bar */}
            <header className="topbar">
                <Link href="/shop" className="logo" style={{ textDecoration: 'none' }}>
                    <div className="logo-mark">J</div>
                    JCER Shop
                </Link>
                <div className="topbar-spacer" />
                <button
                    className="btn btn-default btn-sm"
                    style={{ gap: 8 }}
                    onClick={() => setCartOpen(true)}
                >
                    🛒
                    {cartQty > 0 ? (
                        <span
                            style={{
                                background: 'var(--green)',
                                color: '#fff',
                                borderRadius: 99,
                                padding: '1px 7px',
                                fontSize: 11,
                                fontFamily: 'var(--mono)',
                                fontWeight: 700,
                            }}
                        >
                            {cartQty}
                        </span>
                    ) : (
                        'Cart'
                    )}
                </button>
            </header>

            {/* Tab Navigation */}
            <nav className="tab-bar">
                {tabs.map((tab) => (
                    <Link
                        key={tab.key}
                        href={tab.href}
                        className={`tab-item ${pathname === tab.href ? 'active' : ''}`}
                    >
                        {tab.icon} {tab.label}
                    </Link>
                ))}
            </nav>

            {/* Page Content */}
            {children}

            {/* Cart Sheet */}
            <CartSheet
                open={cartOpen}
                onClose={() => setCartOpen(false)}
                onCheckout={() => {
                    setCartOpen(false)
                    router.push('/checkout')
                }}
            />
        </div>
    )
}
