import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../../Layouts/AuthenticatedLayout';

export default function Show({ item, movements }) {
    const form = useForm({ type: 'in', quantity: '', notes: '' });
    const input = 'rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900';
    const card = 'mb-4 rounded-xl bg-white p-5 shadow dark:bg-gray-800 dark:text-gray-200';

    const submit = (e) => {
        e.preventDefault();
        form.post(route('admin.inventory.adjust', item.id), { onSuccess: () => form.reset() });
    };

    return (
        <AuthenticatedLayout>
            <Head title={item.name} />
            <div className={card}>
                <Link href={route('admin.inventory.index')} className="text-sm underline">← Back</Link>
                <h2 className="mt-2 text-2xl font-bold">{item.name}</h2>
                <p>Stock: <b>{item.stock_quantity} {item.unit}</b> · Reorder at {item.reorder_threshold}</p>
            </div>

            <form onSubmit={submit} className={`${card} flex flex-wrap gap-2`}>
                <select className={input} value={form.data.type} onChange={(e) => form.setData('type', e.target.value)}>
                    <option value="in">Stock In</option>
                    <option value="out">Stock Out</option>
                    <option value="adjustment">Set Exact Stock</option>
                </select>
                <input className={input} type="number" step="any" min="0.01" placeholder="Quantity" required
                    value={form.data.quantity} onChange={(e) => form.setData('quantity', e.target.value)} />
                <input className={input} placeholder="Reason" required
                    value={form.data.notes} onChange={(e) => form.setData('notes', e.target.value)} />
                <button disabled={form.processing} className="rounded-md bg-[#1B4332] px-4 text-sm font-bold text-[#A8E800]">Save</button>
                {Object.values(form.errors).map((error) => <p key={error} className="w-full text-sm text-red-600">{error}</p>)}
            </form>

            <div className={`${card} overflow-x-auto`}>
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr>{['Date', 'Type', 'Qty', 'Before', 'After', 'By', 'Notes'].map((h) => <th key={h} className="p-2">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                        {movements.data.map((m) => (
                            <tr key={m.id} className="border-t border-gray-100 dark:border-gray-700">
                                <td className="p-2">{new Date(m.created_at).toLocaleDateString()}</td>
                                <td className="p-2">{m.type}</td>
                                <td className="p-2">{m.quantity}</td>
                                <td className="p-2">{m.quantity_before}</td>
                                <td className="p-2">{m.quantity_after}</td>
                                <td className="p-2">{m.performed_by?.first_name ?? '—'}</td>
                                <td className="p-2">{m.notes}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="mt-3 flex gap-4 text-sm">
                    {movements.prev_page_url && <Link href={movements.prev_page_url}>← Newer</Link>}
                    {movements.next_page_url && <Link href={movements.next_page_url}>Older →</Link>}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}