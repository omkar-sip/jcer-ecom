export default function ProductsPage() {
    return (
        <div style={{ padding: '16px 16px 0' }}>
            <div className="row" style={{ marginBottom: 10 }}>
                <div className="section-heading" style={{ marginBottom: 0 }}>Product Manager</div>
                <button className="btn btn-primary btn-sm">+ Add Item</button>
            </div>
            <div className="empty">
                <div className="empty-icon">📦</div>
                <div className="empty-title">Product Manager</div>
                <div className="empty-sub">Manage your product catalog from here. Coming in the next feature phase.</div>
            </div>
        </div>
    )
}
