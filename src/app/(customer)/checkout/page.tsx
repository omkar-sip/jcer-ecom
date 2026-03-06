'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/providers/CartProvider'
import { useToast } from '@/providers/ToastProvider'

export default function CheckoutPage() {
    const router = useRouter()
    const { cart, cartTotal, clearCart } = useCart()
    const { fire } = useToast()

    const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cash'>('upi')
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [note, setNote] = useState('')
    const [loading, setLoading] = useState(false)
    const [orderNumber, setOrderNumber] = useState<string | null>(null)

    // If cart is empty and no success, redirect
    if (cart.length === 0 && !orderNumber) {
        return (
            <div className="page-pad">
                <div className="empty" style={{ marginTop: 40 }}>
                    <div className="empty-icon">🛒</div>
                    <div className="empty-title">Your cart is empty</div>
                    <div className="empty-sub">Add items before checking out.</div>
                    <button
                        className="btn btn-primary"
                        style={{ marginTop: 16 }}
                        onClick={() => router.push('/shop')}
                    >
                        Browse Shop
                    </button>
                </div>
            </div>
        )
    }

    // ── Success Screen ────────────────────────────────────────────
    if (orderNumber) {
        return (
            <div className="page-pad">
                <div className="success-wrap">
                    <div className="success-icon-wrap">✅</div>
                    <div className="success-title">Order Placed!</div>
                    <div className="success-sub">
                        Your order has been received and is being prepared. You&apos;ll be
                        notified when it&apos;s ready for pickup.
                    </div>
                    <div className="order-chip">📋 {orderNumber}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
                        <button
                            className="btn btn-primary btn-lg btn-full"
                            onClick={() => router.push('/orders')}
                        >
                            Track My Order
                        </button>
                        <button
                            className="btn btn-default btn-lg btn-full"
                            onClick={() => router.push('/shop')}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    // ── Checkout Form ─────────────────────────────────────────────
    async function handlePlaceOrder() {
        if (!name.trim()) {
            fire('Enter your name', 'err')
            return
        }

        setLoading(true)
        try {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: cart,
                    paymentMethod,
                    customerName: name,
                    customerPhone: phone,
                    note,
                }),
            })

            const data = await res.json()

            if (data.success) {
                setOrderNumber(data.orderNumber)
                clearCart()
                fire('Order placed successfully! ✓')
            } else {
                fire(data.error || 'Order failed', 'err')
            }
        } catch {
            fire('Something went wrong', 'err')
        } finally {
            setLoading(false)
        }
    }

    const payOpts: [string, string, string, string][] = [
        ['upi', '📱', 'UPI / QR Code', 'Pay instantly via any UPI app'],
        ['cash', '💵', 'Cash on Pickup', 'Pay when you collect your order'],
    ]

    return (
        <div className="page-pad">
            {/* Order Summary */}
            <div className="section">
                <div className="section-heading">Order Summary</div>
                <div className="card">
                    {cart.map((item) => (
                        <div key={item.id} className="cart-line">
                            <div
                                className="cart-line-icn"
                                style={{ background: item.bg || '#F1F8FF' }}
                            >
                                {item.icon}
                            </div>
                            <div className="cart-line-info">
                                <div className="cart-line-name">{item.name}</div>
                                <div className="cart-line-sub">
                                    {item.sub || `Qty: ${item.qty}`}
                                </div>
                            </div>
                            <div className="cart-line-price">₹{item.price * item.qty}</div>
                        </div>
                    ))}
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '14px 16px',
                            borderTop: '1px solid var(--border)',
                            fontWeight: 800,
                            fontSize: 16,
                        }}
                    >
                        <span>Total</span>
                        <span style={{ fontFamily: 'var(--mono)', fontSize: 20 }}>₹{cartTotal}</span>
                    </div>
                </div>
            </div>

            {/* Customer Details */}
            <div className="section" style={{ paddingTop: 0 }}>
                <div className="section-heading">Your Details</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div className="field">
                        <div className="field-label">Name *</div>
                        <input
                            className="input"
                            placeholder="Your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="field">
                        <div className="field-label">
                            Phone{' '}
                            <span style={{ fontWeight: 400, color: 'var(--ink4)' }}>(optional)</span>
                        </div>
                        <input
                            className="input"
                            placeholder="For pickup notification"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>
                    <div className="field">
                        <div className="field-label">
                            Note{' '}
                            <span style={{ fontWeight: 400, color: 'var(--ink4)' }}>(optional)</span>
                        </div>
                        <input
                            className="input"
                            placeholder="Any special instructions…"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Payment Method */}
            <div className="section" style={{ paddingTop: 0 }}>
                <div className="section-heading">Payment Method</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {payOpts.map(([value, icon, label, sub]) => (
                        <div
                            key={value}
                            className={`pay-opt ${paymentMethod === value ? 'on' : ''}`}
                            onClick={() => setPaymentMethod(value as 'upi' | 'cash')}
                        >
                            <div className="pay-opt-icon">{icon}</div>
                            <div>
                                <div className="pay-opt-label">{label}</div>
                                <div className="pay-opt-sub">{sub}</div>
                            </div>
                            <div className="pay-radio">
                                <div className="pay-radio-dot" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Place Order */}
            <div className="section" style={{ paddingTop: 0, paddingBottom: 32 }}>
                <button
                    className="btn btn-primary btn-lg btn-full"
                    disabled={loading}
                    onClick={handlePlaceOrder}
                    style={{ opacity: loading ? 0.7 : 1 }}
                >
                    {loading ? 'Placing Order…' : `Place Order · ₹${cartTotal}`}
                </button>
            </div>
        </div>
    )
}
