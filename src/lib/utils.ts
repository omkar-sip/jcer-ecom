/**
 * General-purpose utility helpers.
 */

/** Format currency in INR */
export function formatINR(amount: number): string {
    return `₹${amount.toLocaleString('en-IN')}`
}

/** Generate a short time-ago string */
export function timeAgo(date: Date | string): string {
    const now = new Date()
    const then = typeof date === 'string' ? new Date(date) : date
    const diffMs = now.getTime() - then.getTime()
    const diffMin = Math.floor(diffMs / 60000)

    if (diffMin < 1) return 'Just now'
    if (diffMin < 60) return `${diffMin} min ago`
    const diffHr = Math.floor(diffMin / 60)
    if (diffHr < 24) return `${diffHr}h ago`
    const diffDay = Math.floor(diffHr / 24)
    return `${diffDay}d ago`
}

/** Classname helper — joins truthy values */
export function cn(...classes: (string | false | null | undefined)[]): string {
    return classes.filter(Boolean).join(' ')
}
