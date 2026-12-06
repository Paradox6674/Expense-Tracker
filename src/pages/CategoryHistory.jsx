const categoryData = [
  { name: 'Food', spent: 420, budget: 500, trend: '+12%', note: 'Groceries & dining' },
  { name: 'Transport', spent: 210, budget: 300, trend: '-5%', note: 'Fuel & rides' },
  { name: 'Shopping', spent: 580, budget: 600, trend: '+8%', note: 'Essentials & lifestyle' },
  { name: 'Bills', spent: 340, budget: 400, trend: '+3%', note: 'Utilities & subscriptions' },
]

const recentEntries = [
  { date: 'Oct 01', item: 'Grocery shopping', amount: 68.42, type: 'Expense' },
  { date: 'Oct 03', item: 'Fuel refill', amount: 54.9, type: 'Expense' },
  { date: 'Oct 06', item: 'Salary deposit', amount: 2400, type: 'Income' },
  { date: 'Oct 08', item: 'Streaming bundle', amount: 14.99, type: 'Expense' },
]

const summary = [
  { label: 'Total spent', value: '$1,550', tone: '#ef4444' },
  { label: 'Monthly budget', value: '$2,000', tone: '#3b82f6' },
  { label: 'Remaining', value: '$450', tone: '#10b981' },
]

const styles = {
  page: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '32px 20px 48px',
    fontFamily: 'Arial, sans-serif',
    color: '#1f2937',
    background: '#f8fafc',
    minHeight: '100vh',
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '28px',
    gap: '16px',
    flexWrap: 'wrap',
  },
  eyebrow: {
    margin: 0,
    fontSize: '12px',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#6b7280',
    fontWeight: 700,
  },
  title: {
    margin: '8px 0 0',
    fontSize: '36px',
    lineHeight: 1.2,
  },
  primaryButton: {
    background: '#111827',
    color: '#fff',
    border: 'none',
    padding: '12px 18px',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: 700,
    cursor: 'pointer',
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '18px',
    marginBottom: '26px',
  },
  statCard: {
    background: '#fff',
    borderRadius: '18px',
    padding: '18px 20px',
    boxShadow: '0 10px 24px rgba(15, 23, 42, 0.04)',
    border: '1px solid #e5e7eb',
  },
  statLabel: {
    color: '#6b7280',
    fontSize: '13px',
    marginBottom: '12px',
  },
  statValue: {
    fontSize: '28px',
    fontWeight: 700,
    color: '#111827',
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 1.2fr',
    gap: '20px',
  },
  panel: {
    background: '#fff',
    borderRadius: '18px',
    border: '1px solid #e5e7eb',
    boxShadow: '0 10px 24px rgba(15, 23, 42, 0.04)',
    padding: '22px',
  },
  panelTitle: {
    margin: '0 0 16px',
    fontSize: '20px',
  },
  categoryList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  categoryItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '12px 14px',
    background: '#f9fafb',
    borderRadius: '12px',
    border: '1px solid #eef2f7',
  },
  categoryMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: '#3b82f6',
    display: 'inline-block',
  },
  categoryName: {
    display: 'block',
    fontWeight: 700,
    fontSize: '15px',
  },
  categoryNote: {
    display: 'block',
    color: '#6b7280',
    fontSize: '12px',
    marginTop: '2px',
  },
  categoryValues: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '4px',
    fontSize: '13px',
  },
  valueStrong: {
    fontWeight: 700,
    color: '#111827',
  },
  trend: {
    color: '#10b981',
    fontWeight: 700,
  },
  tableWrap: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    fontSize: '12px',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    padding: '0 0 12px',
    borderBottom: '1px solid #e5e7eb',
  },
  td: {
    padding: '14px 0',
    borderBottom: '1px solid #f1f5f9',
    fontSize: '14px',
  },
  badge: {
    display: 'inline-block',
    padding: '6px 10px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 700,
    background: '#e0f2fe',
    color: '#0369a1',
  },
  incomeBadge: {
    background: '#dcfce7',
    color: '#166534',
  },
  amountExpense: {
    fontWeight: 700,
    color: '#ef4444',
  },
  amountIncome: {
    fontWeight: 700,
    color: '#16a34a',
  },
  '@media (max-width: 820px)': {
    contentGrid: {
      gridTemplateColumns: '1fr',
    },
  },
}

const CategoryHistory = () => {
  return (
    <div style={styles.page}>
      <div style={styles.headerRow}>
        <div>
          <p style={styles.eyebrow}>Budget overview</p>
          <h1 style={styles.title}>Category History</h1>
        </div>
        <button style={styles.primaryButton}>+ Add Expense</button>
      </div>

      <div style={styles.summaryGrid}>
        {summary.map((item) => (
          <div key={item.label} style={styles.statCard}>
            <div style={styles.statLabel}>{item.label}</div>
            <div style={{ ...styles.statValue, color: item.tone }}>{item.value}</div>
          </div>
        ))}
      </div>

      <div style={styles.contentGrid}>
        <section style={styles.panel}>
          <h2 style={styles.panelTitle}>Category performance</h2>
          <div style={styles.categoryList}>
            {categoryData.map((category) => (
              <div key={category.name} style={styles.categoryItem}>
                <div style={styles.categoryMeta}>
                  <span style={{ ...styles.dot, background: category.name === 'Food' ? '#f97316' : category.name === 'Transport' ? '#3b82f6' : category.name === 'Shopping' ? '#8b5cf6' : '#10b981' }} />
                  <div>
                    <span style={styles.categoryName}>{category.name}</span>
                    <span style={styles.categoryNote}>{category.note}</span>
                  </div>
                </div>

                <div style={styles.categoryValues}>
                  <span style={styles.valueStrong}>${category.spent}</span>
                  <span style={styles.trend}>{category.trend}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={styles.panel}>
          <h2 style={styles.panelTitle}>Recent transactions</h2>
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Date</th>
                  <th style={styles.th}>Item</th>
                  <th style={styles.th}>Type</th>
                  <th style={styles.th}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentEntries.map((entry) => (
                  <tr key={`${entry.date}-${entry.item}`}>
                    <td style={styles.td}>{entry.date}</td>
                    <td style={styles.td}>{entry.item}</td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.badge,
                          ...(entry.type === 'Income' ? styles.incomeBadge : {}),
                        }}
                      >
                        {entry.type}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <span style={entry.type === 'Income' ? styles.amountIncome : styles.amountExpense}>
                        {entry.type === 'Income' ? '+' : '-'}${Math.abs(entry.amount).toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

export default CategoryHistory
