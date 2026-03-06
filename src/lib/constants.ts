// ── Categories ─────────────────────────────────────────────────

export const CATEGORIES = [
    { id: 'All', label: 'All', icon: '🛍️' },
    { id: 'Paper', label: 'Paper', icon: '📄' },
    { id: 'Pens', label: 'Pens & Markers', icon: '🖊️' },
    { id: 'Notebooks', label: 'Notebooks', icon: '📓' },
    { id: 'Files', label: 'Files & Clips', icon: '📁' },
    { id: 'Binding', label: 'Binding', icon: '📌' },
    { id: 'Geometry', label: 'Geometry', icon: '📐' },
    { id: 'Accessories', label: 'Accessories', icon: '🔢' },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']

// ── Icon & Color Options (for product admin) ──────────────────

export const ICON_OPTIONS = [
    '📄', '📋', '🖼️', '🌈', '🔲', '🗂️', '🖊️', '🖋️', '✒️', '🖍️',
    '✏️', '🌟', '🔑', '📓', '📔', '📊', '📒', '🗒️', '🧪', '🎨',
    '📁', '🗃️', '📦', '🔗', '📎', '🔄', '📌', '📍', '🔩', '✨',
    '🌀', '🎁', '📐', '📏', '🔭', '🧭', '🧹', '✂️', '🔢', '💾',
    '🎀', '🔧', '🏷️',
]

export const BG_COLOR_OPTIONS = [
    '#F0F7FF', '#FFF8F0', '#F5F0FF', '#F0FFF5',
    '#FFF0F5', '#FFFFF0', '#F0F8FF', '#FFF5F0',
    '#F0FFFF', '#FFF0FF', '#F5FFF0', '#F0F5FF',
]

// ── Order Status ──────────────────────────────────────────────

export const ORDER_STATUSES = {
    pending: { badgeClass: 'badge-yellow', label: 'Pending' },
    in_progress: { badgeClass: 'badge-blue', label: 'In Progress' },
    ready: { badgeClass: 'badge-green', label: 'Ready for Pickup' },
    completed: { badgeClass: 'badge-gray', label: 'Completed' },
    rejected: { badgeClass: 'badge-red', label: 'Rejected' },
} as const

export type OrderStatus = keyof typeof ORDER_STATUSES

export function getStatusInfo(status: string) {
    return ORDER_STATUSES[status as OrderStatus] ?? { badgeClass: 'badge-gray', label: status }
}

// ── Departments ───────────────────────────────────────────────

export const DEPARTMENTS = [
    'CSE', 'ECE', 'Mechanical', 'Civil', 'MBA', 'MCA', 'BCA', 'Commerce', 'Arts',
]

export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year']
