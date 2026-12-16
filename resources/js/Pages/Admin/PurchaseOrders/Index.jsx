import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../../Layouts/AuthenticatedLayout';

export default function Index({ orders, filters }) {
    const [query, setQuery] = useState({ search: filters.search ?? '', status: filters.status ?? '' });
    const input = 'rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100';

    const submit = (e) => {
        e.preventDefault();
        router.get(route('admin.purchase-orders.index'), query, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Purchase Orders" />
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Purchase Orders</h2>
                <Link href={route('admin.purchase-orders.create')} className="rounded-full bg-[#1B4332] px-4 py-2 text-sm font-bold text-[#A8E800]">+ New PO</Link>
            </div>

            <form onSubmit={submit} className="mb-4 flex flex-wrap gap-2">
                <input className={input} placeholder="PO number or supplier" value={query.search}
                    onChange={(e) => setQuery({ ...query, search: e.target.value })} />
                <select className={input} value={query.status} onChange={(e) => setQuery({ ...query, status: e.target.value })}>
                    <option value="">All Status</option>
                    {['pending', 'ordered', 'received', 'cancelled'].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button className="rounded-md bg-[#2D6A4F] px-4 text-sm text-white">Filter</button>
            </form>

            <div className="overflow-x-auto rounded-xl bg-white shadow dark:bg-gray-800 dark:text-gray-200">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr>{['PO Number', 'Supplier', 'Ordered', 'Total', 'Status'].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                        {orders.data.map((o) => (
                            <tr key={o.id} className="border-t border-gray-100 dark:border-gray-700">
                                <td className="p-3"><Link href={route('admin.purchase-orders.show', o.id)} className="font-semibold underline">{o.order_number}</Link></td>
                                <td className="p-3">{o.supplier?.name ?? '—'}</td>
                                <td className="p-3">{o.ordered_at}</td>
                                <td className="p-3">₱{o.total_cost}</td>
                                <td className="p-3">{o.status}</td>
                            </tr>
                        ))}
                        {!orders.data.length && <tr><td colSpan="5" className="p-8 text-center">No purchase orders found.</td></tr>}
                    </tbody>
                </table>
            </div>

            <div className="mt-3 flex gap-4 text-sm dark:text-gray-200">
                {orders.prev_page_url && <Link href={orders.prev_page_url}>← Previous</Link>}
                {orders.next_page_url && <Link href={orders.next_page_url}>Next →</Link>}
            </div>
        </AuthenticatedLayout>
    );
}