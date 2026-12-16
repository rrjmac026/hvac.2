import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../../Layouts/AuthenticatedLayout';

const blank = { inventory_item_id: '', quantity_ordered: 1, unit_cost: 0 };

export default function Form({ order, suppliers, items = [] }) {
    const form = useForm({
        supplier_id: order?.supplier_id ?? '',
        ordered_at: order?.ordered_at ?? new Date().toLocaleDateString('en-CA'),
        status: order?.status ?? 'ordered',
        notes: order?.notes ?? '',
        items: [{ ...blank }],
    });
    const input = 'rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900';

    const setLine = (index, changes) =>
        form.setData('items', form.data.items.map((line, i) => (i === index ? { ...line, ...changes } : line)));

    const submit = (e) => {
        e.preventDefault();
        order ? form.put(route('admin.purchase-orders.update', order.id)) : form.post(route('admin.purchase-orders.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title={order ? 'Edit PO' : 'New PO'} />
            <form onSubmit={submit} className="mx-auto max-w-3xl space-y-4 rounded-xl bg-white p-6 shadow dark:bg-gray-800 dark:text-gray-200">
                <h2 className="text-xl font-bold">{order ? `Edit ${order.order_number}` : 'New Purchase Order'}</h2>

                <select className={`${input} w-full`} required value={form.data.supplier_id}
                    onChange={(e) => form.setData('supplier_id', e.target.value)}>
                    <option value="">Select supplier</option>
                    {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <input type="date" className={`${input} w-full`} required value={form.data.ordered_at}
                    onChange={(e) => form.setData('ordered_at', e.target.value)} />

                {order ? (
                    <select className={`${input} w-full`} value={form.data.status}
                        onChange={(e) => form.setData('status', e.target.value)}>
                        {['pending', 'ordered', 'cancelled'].map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                ) : (
                    <div className="space-y-2">
                        <p className="text-sm font-bold">Items (item, quantity, unit cost)</p>
                        {form.data.items.map((line, i) => (
                            <div key={i} className="flex flex-wrap gap-2">
                                <select className={`${input} flex-1`} required value={line.inventory_item_id}
                                    onChange={(e) => setLine(i, {
                                        inventory_item_id: e.target.value,
                                        unit_cost: items.find((x) => x.id == e.target.value)?.unit_price ?? 0,
                                    })}>
                                    <option value="">Select item</option>
                                    {items.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                                </select>
                                {['quantity_ordered', 'unit_cost'].map((key) => (
                                    <input key={key} type="number" step="any" min={key === 'unit_cost' ? 0 : 0.01} required
                                        className={`${input} w-28`} value={line[key]}
                                        onChange={(e) => setLine(i, { [key]: e.target.value })} />
                                ))}
                                {form.data.items.length > 1 && (
                                    <button type="button" className="text-red-600"
                                        onClick={() => form.setData('items', form.data.items.filter((_, x) => x !== i))}>✕</button>
                                )}
                            </div>
                        ))}
                        <button type="button" className="text-sm underline"
                            onClick={() => form.setData('items', [...form.data.items, { ...blank }])}>+ Add line</button>
                        <p className="text-right font-bold">
                            Total: ₱{form.data.items.reduce((sum, l) => sum + l.quantity_ordered * l.unit_cost, 0).toFixed(2)}
                        </p>
                    </div>
                )}

                <textarea className={`${input} w-full`} placeholder="Notes" value={form.data.notes}
                    onChange={(e) => form.setData('notes', e.target.value)} />
                {Object.entries(form.errors).map(([key, error]) => <p key={key} className="text-sm text-red-600">{error}</p>)}

                <div className="flex justify-end gap-3">
                    <Link href={route('admin.purchase-orders.index')} className="px-4 py-2 text-sm">Back</Link>
                    <button disabled={form.processing} className="rounded-md bg-[#1B4332] px-4 py-2 text-sm font-bold text-[#A8E800]">Save</button>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}