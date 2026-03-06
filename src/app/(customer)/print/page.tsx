'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { calcPrintPrice, type PrintConfig } from '@/lib/pricing'
import { useCart } from '@/providers/CartProvider'
import { useToast } from '@/providers/ToastProvider'
import FileUpload from '@/components/print/FileUpload'
import SegmentedControl from '@/components/ui/SegmentedControl'
import PriceBanner from '@/components/print/PriceBanner'

interface Rates {
    print: Record<string, number>
    extra: Record<string, number>
}

export default function PrintPage() {
    const router = useRouter()
    const { addPrintJob } = useCart()
    const { fire } = useToast()

    // Print job state
    const [colour, setColour] = useState<'B&W' | 'Colour'>('B&W')
    const [sides, setSides] = useState<'Single' | 'Double'>('Single')
    const [paper, setPaper] = useState<'A4' | 'A3'>('A4')
    const [pages, setPages] = useState(1)
    const [copies, setCopies] = useState(1)
    const [extras, setExtras] = useState<{ binding?: boolean; lamination?: boolean; spiral?: boolean }>({})
    const [file, setFile] = useState<File | null>(null)
    const [note, setNote] = useState('')

    // Rates from Supabase
    const [rates, setRates] = useState<Rates | null>(null)

    useEffect(() => {
        async function fetchRates() {
            const supabase = createClient()
            const [printRes, extraRes] = await Promise.all([
                supabase.from('print_rates').select('rate_key, price_per_page'),
                supabase.from('extra_rates').select('rate_key, price'),
            ])

            const printRates: Record<string, number> = {}
            const extraRates: Record<string, number> = {}

            printRes.data?.forEach((r) => { printRates[r.rate_key] = Number(r.price_per_page) })
            extraRes.data?.forEach((r) => { extraRates[r.rate_key] = Number(r.price) })

            setRates({ print: printRates, extra: extraRates })
        }
        fetchRates()
    }, [])

    function handleFileSelect(f: File | null) {
        setFile(f)
        if (f) {
            setPages(Math.max(1, Math.floor(f.size / 50000)))
        }
    }

    function toggleExtra(key: 'binding' | 'lamination' | 'spiral') {
        setExtras((prev) => ({ ...prev, [key]: !prev[key] }))
    }

    const config: PrintConfig = { colour, sides, paper, pages, copies, extras }
    const price = calcPrintPrice(
        config,
        rates?.print ?? undefined,
        rates?.extra ?? undefined,
    )

    function handleAddToCart() {
        if (!file) {
            fire('Upload a file first', 'err')
            return
        }

        const label = `${copies}× · ${colour} · ${sides}-sided · ${paper}`
        addPrintJob({
            id: 'print-' + Date.now(),
            name: file.name,
            sub: label,
            icon: '🖨️',
            bg: '#F1F8FF',
            price,
            qty: 1,
        })

        // Reset form
        setFile(null)
        setColour('B&W')
        setSides('Single')
        setPaper('A4')
        setPages(1)
        setCopies(1)
        setExtras({})
        setNote('')

        fire('Print job added to cart ✓')
        router.push('/shop')
    }

    const addOnOptions: [string, string, string][] = [
        ['binding', '📌 Binding', `₹${rates?.extra?.binding ?? 15}`],
        ['lamination', '✨ Lamination', `₹${rates?.extra?.lamination ?? 8}/copy`],
        ['spiral', '🌀 Spiral', `₹${rates?.extra?.spiral ?? 25}`],
    ]

    return (
        <div className="page-pad">
            <div className="section">
                <div className="section-heading">🖨️ Build Your Print Order</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {/* File Upload */}
                    <FileUpload file={file} onFileSelect={handleFileSelect} pages={pages} />

                    {/* Print Type */}
                    <div className="field">
                        <div className="field-label">Print Type</div>
                        <SegmentedControl
                            options={[
                                ['B&W', '⬛ Black & White'],
                                ['Colour', '🎨 Colour'],
                            ]}
                            value={colour}
                            onChange={(v) => setColour(v as 'B&W' | 'Colour')}
                        />
                    </div>

                    {/* Sides */}
                    <div className="field">
                        <div className="field-label">Sides</div>
                        <SegmentedControl
                            options={[
                                ['Single', '📄 Single-sided'],
                                ['Double', '📋 Double-sided'],
                            ]}
                            value={sides}
                            onChange={(v) => setSides(v as 'Single' | 'Double')}
                        />
                    </div>

                    {/* Paper Size + Copies */}
                    <div className="two-col">
                        <div className="field">
                            <div className="field-label">Paper Size</div>
                            <select
                                className="select"
                                value={paper}
                                onChange={(e) => setPaper(e.target.value as 'A4' | 'A3')}
                            >
                                <option>A4</option>
                                <option>A3</option>
                            </select>
                        </div>
                        <div className="field">
                            <div className="field-label">Copies</div>
                            <input
                                className="input"
                                type="number"
                                min={1}
                                max={99}
                                value={copies}
                                onChange={(e) => setCopies(Math.max(1, +e.target.value))}
                            />
                        </div>
                    </div>

                    {/* Pages */}
                    <div className="field">
                        <div className="field-label">Number of Pages</div>
                        <div className="field-hint">Auto-detected from file. Adjust if needed.</div>
                        <input
                            className="input"
                            style={{ marginTop: 5 }}
                            type="number"
                            min={1}
                            value={pages}
                            onChange={(e) => setPages(Math.max(1, +e.target.value))}
                        />
                    </div>

                    {/* Add-ons */}
                    <div className="field">
                        <div className="field-label">Add-ons</div>
                        <div className="chip-row" style={{ marginTop: 6 }}>
                            {addOnOptions.map(([key, label, priceLabel]) => (
                                <button
                                    key={key}
                                    className={`chip ${extras[key as keyof typeof extras] ? 'on' : ''}`}
                                    onClick={() => toggleExtra(key as 'binding' | 'lamination' | 'spiral')}
                                >
                                    {label}{' '}
                                    <span style={{ color: 'var(--ink4)', fontWeight: 400, fontSize: 12 }}>
                                        {priceLabel}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Special Instructions */}
                    <div className="field">
                        <div className="field-label">
                            Special Instructions{' '}
                            <span style={{ fontWeight: 400, color: 'var(--ink4)' }}>(optional)</span>
                        </div>
                        <input
                            className="input"
                            style={{ marginTop: 5 }}
                            placeholder="e.g. print pages 3–10 only, staple top-left corner…"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                    </div>

                    {/* Price Banner */}
                    <PriceBanner
                        price={price}
                        pages={pages}
                        copies={copies}
                        colour={colour}
                        sides={sides}
                        onAddToCart={handleAddToCart}
                    />
                </div>
            </div>
        </div>
    )
}
