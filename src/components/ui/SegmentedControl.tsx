'use client'

interface SegmentedControlProps {
    options: [string, string][] // [value, label] pairs
    value: string
    onChange: (value: string) => void
}

export default function SegmentedControl({ options, value, onChange }: SegmentedControlProps) {
    return (
        <div className="seg">
            {options.map(([v, label]) => (
                <button
                    key={v}
                    className={`seg-opt ${value === v ? 'on' : ''}`}
                    onClick={() => onChange(v)}
                >
                    {label}
                </button>
            ))}
        </div>
    )
}
