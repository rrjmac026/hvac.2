import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';

const statuses = ['draft', 'issued', 'paid', 'partially_paid', 'cancelled'];
const peso = (n) => `₱${Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;
const input = 'rounded-full border-gray-300 px-5 text-sm dark:border-[#24402D] dark:bg-[#11231A] dark:text-white';
const muted = 'text-gray-500 dark:text-gray-400';

const badges = {
    draft: 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300',
    issued: 'bg-sky-100 text-sky-800 dark:bg-sky-400/15 dark:text-sky-300',
    paid: 'bg-green-100 text-green-800 dark:bg-[#A8E800]/15 dark:text-[#C5F24A]',
    partially_paid: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-300',
};

export default function Index({ invoices, filters }) {
    const [query, setQuery] = useState({ search: filters.search ?? '', status: filters.status ?? '' });

    const search = (e) => {
        e.preventDefault();
        router.get(route('clinic.invoices.index'), query, { preserveState: true });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Invoices" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Invoices</h2>
            <p className={`mb-6 text-sm ${muted}`}>Billing history</p>

            <form onSubmit={search} className="mb-4 flex flex-wrap gap-2">
                <input className={`${input} w-full max-w-md`} placeholder="Search invoice number or client" value={query.search}
                    onChange={(e) => setQuery({ ...query, search: e.target.value })} />
                <select className={`${input} pr-10 capitalize`} value={query.status}
                    onChange={(e) => setQuery({ ...query, status: e.target.value })}>
                    <option value="">All statuses</option>
                    {statuses.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </select>
                <button className="rounded-full bg-[#2D6A4F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#245740]">Filter</button>
            </form>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-[#24402D] dark:bg-[#11231A]">
                <table className="w-full text-left text-sm text-gray-800 dark:text-gray-100">
                    <thead className={`border-b border-gray-200 dark:border-[#24402D] ${muted}`}>
                        <tr>
                            <th className="px-5 py-3 font-medium">Invoice</th>
                            <th className="px-5 py-3 font-medium">Client</th>
                            <th className="px-5 py-3 font-medium">Date</th>
                            <th className="px-5 py-3 text-right font-medium">Total</th>
                            <th className="px-5 py-3 font-medium">Status</th>
                            <th className="px-5 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoices.data.map((inv) => (
                            <tr key={inv.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 dark:border-[#1D3325] dark:hover:bg-white/5">
                                <td className="whitespace-nowrap px-5 py-4 font-semibold">{inv.invoice_number}</td>
                                <td className="px-5 py-4">{inv.client ? `${inv.client.first_name} ${inv.client.last_name}` : 'Walk-in'}</td>
                                <td className={`px-5 py-4 ${muted}`}>{new Date(inv.issued_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                                <td className="px-5 py-4 text-right font-semibold">{peso(inv.total)}</td>
                                <td className="px-5 py-4">
                                    <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold capitalize ${badges[inv.status]}`}>
                                        {inv.status.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-5 py-4 text-right">
                                    <Link href={route('clinic.invoices.show', inv.id)} className="font-semibold text-[#2D6A4F] hover:underline dark:text-[#A8E800]">View</Link>
                                </td>
                            </tr>
                        ))}
                        {!invoices.data.length && <tr><td colSpan="6" className={`p-12 text-center ${muted}`}>No invoices found.</td></tr>}
                    </tbody>
                </table>
            </div>

            <Pagination links={invoices.links} />
        </AuthenticatedLayout>
    );
}