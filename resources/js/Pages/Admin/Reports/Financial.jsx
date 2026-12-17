import Report, { Table, BarChart, peso } from '../../../Components/Report';

export default function Financial({ from, to, summary, byPaymentMethod, dailyRevenue, topItems }) {
    const stats = [
        ['Gross Sales', peso(summary.gross_sales)],
        ['Collected', peso(summary.total_collected)],
        ['Balance', peso(summary.total_balance)],
        ['Discounts', peso(summary.total_discount)],
        ['Invoices', summary.invoice_count],
    ];

    return (
        <Report title="Financial Report" routeName="admin.reports.financial" from={from} to={to} stats={stats}>
            <Table title="Daily Revenue" headers={['Date', 'Transactions', 'Revenue']}
                rows={dailyRevenue.map((d) => [d.date, d.transactions, peso(d.revenue)])} />
            <Table title="Payment Methods" headers={['Method', 'Count', 'Total']}
                rows={byPaymentMethod.map((p) => [p.payment_method, p.count, peso(p.total)])} />
            <Table title="Top Selling Items" headers={['Item', 'Qty', 'Sales']}
                rows={topItems.map((t) => [t.description, t.total_qty, peso(t.total_sales)])} />
            <BarChart title="Revenue Trend" format={peso}
                data={dailyRevenue.map((d) => [d.date, d.revenue])} />
            <BarChart title="Collections by Method" format={peso}
                data={byPaymentMethod.map((p) => [p.payment_method, p.total])} />
        </Report>
    );
}