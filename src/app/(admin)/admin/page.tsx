export default function AdminQueuePage() {
    return (
        <>
            <div className="stat-grid">
                <div className="stat-card card" style={{ background: '#FFF3E8', borderColor: '#F5CBA7' }}>
                    <div className="stat-card-label">PENDING</div>
                    <div className="stat-card-value" style={{ color: 'var(--orange)' }}>0</div>
                    <div className="stat-card-sub">Need attention</div>
                </div>
                <div className="stat-card card" style={{ background: '#E8F2FF', borderColor: '#B3D0FA' }}>
                    <div className="stat-card-label">IN PROGRESS</div>
                    <div className="stat-card-value" style={{ color: 'var(--blue)' }}>0</div>
                    <div className="stat-card-sub">Being processed</div>
                </div>
                <div className="stat-card card" style={{ background: 'var(--green-lt)', borderColor: 'var(--green-md)' }}>
                    <div className="stat-card-label">TODAY&apos;S REVENUE</div>
                    <div className="stat-card-value" style={{ color: 'var(--green)' }}>₹0</div>
                    <div className="stat-card-sub">0 orders completed</div>
                </div>
                <div className="stat-card card" style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}>
                    <div className="stat-card-label">AVG. READY TIME</div>
                    <div className="stat-card-value" style={{ color: 'var(--ink3)' }}>—</div>
                    <div className="stat-card-sub">No data yet</div>
                </div>
            </div>

            <div style={{ padding: '0 16px 12px' }}>
                <div className="row" style={{ marginBottom: 10 }}>
                    <div className="section-heading" style={{ marginBottom: 0 }}>Live Order Queue</div>
                </div>
                <div className="empty">
                    <div className="empty-icon">📋</div>
                    <div className="empty-title">No orders in queue</div>
                    <div className="empty-sub">
                        Orders will appear here in real time once customers place them.
                    </div>
                </div>
            </div>
        </>
    )
}
