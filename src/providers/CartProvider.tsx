'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Product } from '@/types/database'

// ── Cart Item Types ───────────────────────────────────────────

export interface CartItem {
    id: string
    name: string
    icon: string
    bg: string
    price: number
    qty: number
    type: 'product' | 'print'
    sub?: string // description line for print jobs
}

interface CartContextType {
    cart: CartItem[]
    cartQty: number
    cartTotal: number
    addProduct: (product: Product, qty: number) => void
    addPrintJob: (item: Omit<CartItem, 'type'>) => void
    removeItem: (id: string) => void
    clearCart: () => void
}

const CartContext = createContext<CartContextType>({
    cart: [],
    cartQty: 0,
    cartTotal: 0,
    addProduct: () => { },
    addPrintJob: () => { },
    removeItem: () => { },
    clearCart: () => { },
})

export function useCart() {
    return useContext(CartContext)
}

export default function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([])

    const cartQty = cart.reduce((sum, item) => sum + item.qty, 0)
    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

    const addProduct = useCallback((product: Product, qty: number) => {
        setCart((prev) => {
            const existing = prev.find((x) => x.id === product.id)
            if (existing) {
                return prev.map((x) =>
                    x.id === product.id ? { ...x, qty: x.qty + qty } : x
                )
            }
            return [
                ...prev,
                {
                    id: product.id,
                    name: product.name,
                    icon: product.icon,
                    bg: product.bg_color,
                    price: product.price,
                    qty,
                    type: 'product' as const,
                },
            ]
        })
    }, [])

    const addPrintJob = useCallback((item: Omit<CartItem, 'type'>) => {
        setCart((prev) => [...prev, { ...item, type: 'print' as const }])
    }, [])

    const removeItem = useCallback((id: string) => {
        setCart((prev) => prev.filter((x) => x.id !== id))
    }, [])

    const clearCart = useCallback(() => {
        setCart([])
    }, [])

    return (
        <CartContext.Provider
            value={{ cart, cartQty, cartTotal, addProduct, addPrintJob, removeItem, clearCart }}
        >
            {children}
        </CartContext.Provider>
    )
}
