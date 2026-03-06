'use client'

import { useState } from 'react'
import { CATEGORIES, type CategoryId } from '@/lib/constants'

interface CategoryStripProps {
    onCategoryChange: (category: CategoryId) => void
    activeCategory?: CategoryId
}

export default function CategoryStrip({ onCategoryChange, activeCategory = 'All' }: CategoryStripProps) {
    return (
        <div className="cat-strip-wrap">
            <div
                style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--ink3)',
                    marginBottom: 10,
                    letterSpacing: '.3px',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--mono)',
                }}
            >
                Shop by Category
            </div>
            <div className="cat-strip">
                {CATEGORIES.map((c) => (
                    <div
                        key={c.id}
                        className={`cat-pill ${activeCategory === c.id ? 'active' : ''}`}
                        onClick={() => onCategoryChange(c.id)}
                    >
                        <div className="cat-pill-icon">{c.icon}</div>
                        <div className="cat-pill-label">{c.label}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}
