import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../../Layouts/AuthenticatedLayout';

const panel = 'rounded-2xl border border-gray-200 bg-white p-5 text-gray-900 dark:border-[#24402D] dark:bg-[#11231A] dark:text-gray-100';
const input = 'rounded-lg border-gray-300 text-sm dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white';
const muted = 'text-gray-500 dark:text-gray-400';
const link = 'font-semibold text-[#2D6A4F] hover:underline dark:text-[#A8E800]';

export default function Show({ item, movements }) {
    const form = useForm({ type: 'in', quantity: '', notes: '' });
    const low = Number(item.stock_quantity) <= Number(item.reorder_threshold);

    const submit = (e) => {
        e.preventDefault();
        form.post(route('admin.inventory.adjust', item.id), { preserveScroll: true, onSuccess: () => form.reset() });
    };

    return (
        <AuthenticatedLayout>
            <Head title={item.name} />
            <div className="space-y-4">
                <div className="flex justify-between text-sm">
                    <Link href={route('admin.inventory.index')} className={link}>← Back to inventory</Link>
                    <Link href={route('admin.inventory.edit', item.id)} className={link}>Edit item</Link>
                </div>

                <div className={`${panel} flex flex-wrap justify-between gap-4`}>
                    <div>
                        <h2 className="text-2xl font-bold">{item.name}</h2>
                        <p className={muted}>Reorder at {Number(item.reorder_threshold)} {item.unit}</p>
                    </div>
                    <div className="text-right">
                        <p className={muted}>In stock</p>
                        <p className={`text-4xl font-bold ${low ? 'text-amber-600 dark:text-amber-300' : ''}`}>
                            {Number(item.stock_quantity)} <span className="text-base">{item.unit}</span>
                        </p>
                        {low && <p className="text-sm text-amber-600 dark:text-amber-300">Low stock</p>}
                    </div>
                </div>

                <form onSubmit={submit} className={`${panel} flex flex-wrap gap-2`}>
                    <h3 className="w-full font-bold">Adjust stock</h3>
                    <select aria-label="Adjustment type" className={`${input} pr-10`} value={form.data.type}
                        onChange={(e) => form.setData('type', e.target.value)}>
                        <option value="in">Stock in</option>
                        <option value="out">Stock out</option>
                        <option value="adjustment">Set exact stock</option>
                    </select>
                    <input className={`${input} w-32`} type="number" step="any" min="0.01" placeholder="Quantity" required
                        value={form.data.quantity} onChange={(e) => form.setData('quantity', e.target.value)} />
                    <input className={`${input} min-w-[12rem] flex-1`} placeholder="Reason" required
                        value={form.data.notes} onChange={(e) => form.setData('notes', e.target.value)} />
                    <button disabled={form.processing}
                        className="rounded-full bg-[#2D6A4F] px-6 py-2 text-sm font-semibold text-white hover:bg-[#245740] disabled:opacity-50">
                        Save
                    </button>
                    {Object.values(form.errors).map((error) => <p key={error} className="w-full text-sm text-red-600 dark:text-red-300">{error}</p>)}
                </form>

                <div className={`${panel} overflow-x-auto`}>
                    <h3 className="mb-3 font-bold">Stock history</h3>
                    <table className="w-full text-left text-sm">
                        <thead className={muted}>
                            <tr>{['Date', 'Type', 'Qty', 'Before', 'After', 'By', 'Notes'].map((h) => <th key={h} className="p-2 font-medium">{h}</th>)}</tr>
                        </thead>
                        <tbody>
                            {movements.data.map((m) => (
                                <tr key={m.id} className="border-t border-gray-100 dark:border-[#1D3325]">
                                    <td className="whitespace-nowrap p-2">{new Date(m.created_at).toLocaleDateString([], { dateStyle: 'medium' })}</td>
                                    <td className="p-2 capitalize">{m.type}</td>
                                    <td className="p-2">{Number(m.quantity)}</td>
                                    <td className="p-2">{Number(m.quantity_before)}</td>
                                    <td className="p-2 font-semibold">{Number(m.quantity_after)}</td>
                                    <td className="p-2">{m.performed_by?.first_name ?? '—'}</td>
                                    <td className="p-2">{m.notes}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!movements.data.length && <p className={`p-8 text-center ${muted}`}>No stock movements yet.</p>}
                    <div className="mt-3 flex justify-between text-sm">
                        {movements.prev_page_url ? <Link href={movements.prev_page_url} className={link}>← Newer</Link> : <span />}
                        {movements.next_page_url && <Link href={movements.next_page_url} className={link}>Older →</Link>}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}