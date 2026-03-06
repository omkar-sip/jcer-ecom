'use client'

import { useCart } from '@/providers/CartProvider'

interface CartSheetProps {
    open: boolean
    onClose: () => void
    onCheckout: () => void
}

export default function CartSheet({ open, onClose, onCheckout }: CartSheetProps) {
    const { cart, cartQty, cartTotal, removeItem } = useCart()

    if (!open) return null

    return (
        <div className="overlay" onClick={onClose}>
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
                <div className="sheet-handle" />
                <div className="sheet-header">
                    <div className="sheet-title">
                        Cart{cartQty > 0 ? ` (${cartQty})` : ''}
                    </div>
                    <button className="sheet-close" onClick={onClose}>
                        ✕
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className="empty" style={{ paddingTop: 32 }}>
                        <div className="empty-icon">🛒</div>
                        <div className="empty-title">Your cart is empty</div>
                        <div className="empty-sub">
                            Add items from the shop or a print job.
                        </div>
                    </div>
                ) : (
                    <>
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
                                    <button
                                        style={{
                                            fontSize: 12,
                                            color: 'var(--red)',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            marginTop: 4,
                                            padding: 0,
                                            fontFamily: 'var(--font)',
                                            fontWeight: 600,
                                        }}
                                        onClick={() => removeItem(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="cart-line-price">
                                    ₹{item.price * item.qty}
                                </div>
                            </div>
                        ))}
                        <div className="cart-footer">
                            <div className="cart-total-row">
                                <span className="cart-total-lbl">Subtotal</span>
                                <span className="cart-total-amt">₹{cartTotal}</span>
                            </div>
                            <button
                                className="btn btn-primary btn-lg btn-full"
                                onClick={onCheckout}
                            >
                                Proceed to Checkout →
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
