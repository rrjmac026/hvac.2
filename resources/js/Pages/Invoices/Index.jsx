import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const statuses = ['draft', 'issued', 'paid', 'partially_paid', 'cancelled'];
const peso = (n) => `₱${Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;
const input = 'rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100';

export default function Index({ invoices, filters }) {
    const [query, setQuery] = useState({ search: filters.search ?? '', status: filters.status ?? '' });

    const search = (e) => {
        e.preventDefault();
        router.get(route('clinic.invoices.index'), query, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Invoices" />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Invoices</h2>

            <form onSubmit={search} className="mb-4 flex flex-wrap gap-2">
                <input className={input} placeholder="Invoice no. or client..." value={query.search}
                    onChange={(e) => setQuery({ ...query, search: e.target.value })} />
                <select className={input} value={query.status}
                    onChange={(e) => setQuery({ ...query, status: e.target.value })}>
                    <option value="">All Status</option>
                    {statuses.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </select>
                <button className="rounded-md bg-[#2D6A4F] px-4 text-sm text-white">Filter</button>
            </form>

            <div className="overflow-x-auto rounded-xl bg-white shadow dark:bg-gray-800 dark:text-gray-200">
                <table className="w-full text-left text-sm">
                    <thead className="border-b text-xs uppercase text-gray-500">
                        <tr>
                            {['Invoice', 'Client', 'Date', 'Total', 'Status', ''].map((h) => <th key={h} className="p-3">{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {invoices.data.map((inv) => (
                            <tr key={inv.id} className="border-b border-gray-100 dark:border-gray-700">
                                <td className="p-3 font-semibold">{inv.invoice_number}</td>
                                <td className="p-3">{inv.client ? `${inv.client.first_name} ${inv.client.last_name}` : 'Walk-in'}</td>
                                <td className="p-3">{new Date(inv.issued_at).toLocaleDateString()}</td>
                                <td className="p-3">{peso(inv.total)}</td>
                                <td className="p-3 capitalize">{inv.status.replace('_', ' ')}</td>
                                <td className="p-3 text-right">
                                    <Link href={route('clinic.invoices.show', inv.id)} className="text-green-700 dark:text-green-400">View</Link>
                                </td>
                            </tr>
                        ))}
                        {!invoices.data.length && <tr><td colSpan="6" className="p-8 text-center">No invoices found.</td></tr>}
                    </tbody>
                </table>
            </div>

            <div className="mt-4 flex flex-wrap gap-1 text-sm">
                {invoices.links.map((link, i) => link.url && (
                    <Link key={i} href={link.url}
                        className={`rounded border px-3 py-1 ${link.active ? 'bg-[#1B4332] text-white' : 'dark:text-gray-200'}`}>
                        {link.label.replace('&laquo;', '«').replace('&raquo;', '»')}
                    </Link>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}