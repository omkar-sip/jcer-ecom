import Link from 'next/link'

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingBottom: 76 }}>
            {/* Top Bar */}
            <header className="topbar">
                <div className="logo">
                    <div className="logo-mark">J</div>
                    JCER Admin
                </div>
                <div className="topbar-spacer" />
            </header>

            {/* Page Content */}
            {children}

            {/* Bottom Nav */}
            <nav className="admin-nav">
                <Link href="/admin" className="admin-nav-item on">
                    <div className="admin-nav-icon">📋</div>
                    <div className="admin-nav-label">Queue</div>
                </Link>
                <Link href="/admin/revenue" className="admin-nav-item">
                    <div className="admin-nav-icon">📊</div>
                    <div className="admin-nav-label">Revenue</div>
                </Link>
                <Link href="/admin/pricing" className="admin-nav-item">
                    <div className="admin-nav-icon">💰</div>
                    <div className="admin-nav-label">Pricing</div>
                </Link>
                <Link href="/admin/products" className="admin-nav-item">
                    <div className="admin-nav-icon">📦</div>
                    <div className="admin-nav-label">Products</div>
                </Link>
            </nav>
        </div>
    )
}
