import { Link } from '@inertiajs/react';
import Report, { Table, BarChart } from '../../../Components/Report';

export default function Inventory({ from, to, lowStock, expiring, movements, topConsumed }) {
    return (
        <Report title="Inventory Report" routeName="admin.reports.inventory" from={from} to={to}>
            <Table title="Low Stock" headers={['Item', 'Stock', 'Reorder At']}
                rows={lowStock.map((i) => [i.name, i.stock_quantity, i.reorder_threshold])} />
            <Table title="Expiring Within 90 Days" headers={['Item', 'Expiry']}
                rows={expiring.map((i) => [i.name, i.expiry_date])} />
            <BarChart title="Top Consumed"
                data={topConsumed.map((t) => [t.inventory_item?.name ?? `Item #${t.inventory_item_id}`, t.total_consumed])} />
            <Table title="Stock Movements" headers={['Date', 'Item', 'Type', 'Qty', 'By']}
                rows={movements.data.map((m) => [
                    new Date(m.created_at).toLocaleDateString(), m.inventory_item?.name,
                    m.type, m.quantity, m.performed_by?.first_name,
                ])} />
            <div className="flex gap-4 text-sm dark:text-gray-200">
                {movements.prev_page_url && <Link href={movements.prev_page_url}>← Newer</Link>}
                {movements.next_page_url && <Link href={movements.next_page_url}>Older →</Link>}
            </div>
        </Report>
    );
}