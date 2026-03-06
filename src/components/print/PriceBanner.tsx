'use client'

interface PriceBannerProps {
    price: number
    pages: number
    copies: number
    colour: string
    sides: string
    onAddToCart: () => void
}

export default function PriceBanner({
    price,
    pages,
    copies,
    colour,
    sides,
    onAddToCart,
}: PriceBannerProps) {
    return (
        <div className="price-banner">
            <div>
                <div className="price-banner-label">Estimated Total</div>
                <div className="price-banner-amount">₹{price}</div>
                <div className="price-banner-breakdown">
                    {pages} pages × {copies} {copies > 1 ? 'copies' : 'copy'} · {colour} ·{' '}
                    {sides}-sided
                </div>
            </div>
            <button
                style={{
                    background: 'white',
                    color: 'var(--green)',
                    fontWeight: 800,
                    borderRadius: 'var(--r)',
                    border: 'none',
                    padding: '10px 18px',
                    fontSize: 14,
                    cursor: 'pointer',
                    fontFamily: 'var(--font)',
                    whiteSpace: 'nowrap',
                }}
                onClick={onAddToCart}
            >
                Add to Cart →
            </button>
        </div>
    )
}
