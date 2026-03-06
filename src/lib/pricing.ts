// ── Print Rate Keys ───────────────────────────────────────────

export interface PrintConfig {
    colour: 'B&W' | 'Colour'
    sides: 'Single' | 'Double'
    paper: 'A4' | 'A3'
    pages: number
    copies: number
    extras: {
        binding?: boolean
        lamination?: boolean
        spiral?: boolean
    }
    fileName?: string
    fileUrl?: string
}

// Default rates (used as fallback if DB fetch fails)
export const DEFAULT_PRINT_RATES: Record<string, number> = {
    bw_single_a4: 2,
    bw_double_a4: 3,
    colour_single_a4: 8,
    colour_double_a4: 12,
    bw_single_a3: 4,
    bw_double_a3: 6,
    colour_single_a3: 15,
    colour_double_a3: 22,
}

export const DEFAULT_EXTRA_RATES: Record<string, number> = {
    binding: 15,
    lamination: 8,
    spiral: 25,
}

/**
 * Calculate total price for a print job.
 * Accepts optional rate overrides (from database).
 */
export function calcPrintPrice(
    config: PrintConfig,
    printRates: Record<string, number> = DEFAULT_PRINT_RATES,
    extraRates: Record<string, number> = DEFAULT_EXTRA_RATES,
): number {
    const colourKey = config.colour === 'Colour' ? 'colour' : 'bw'
    const sideKey = config.sides === 'Double' ? 'double' : 'single'
    const paperKey = (config.paper || 'A4').toLowerCase()
    const rateKey = `${colourKey}_${sideKey}_${paperKey}`

    let total = (printRates[rateKey] ?? 2) * config.pages * config.copies

    if (config.extras.binding) total += extraRates.binding ?? 15
    if (config.extras.lamination) total += (extraRates.lamination ?? 8) * config.copies
    if (config.extras.spiral) total += extraRates.spiral ?? 25

    return total
}
