import { Head, Link, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../../Layouts/AuthenticatedLayout';

export default function Show({ order }) {
    const open = !['received', 'cancelled'].includes(order.status);
    const form = useForm({
        received_at: new Date().toLocaleDateString('en-CA'),
        items: order.items.map((l) => ({ id: l.id, quantity_received: l.quantity_ordered })),
    });
    const input = 'rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900';

    const receive = (e) => {
        e.preventDefault();
        if (confirm('Receive this order and update stock?')) form.post(route('admin.purchase-orders.receive', order.id));
    };
    const cancel = () => confirm('Cancel this order?') && router.delete(route('admin.purchase-orders.destroy', order.id));

    return (
        <AuthenticatedLayout>
            <Head title={order.order_number} />
            <form onSubmit={receive} className="space-y-4 rounded-xl bg-white p-6 shadow dark:bg-gray-800 dark:text-gray-200">
                <Link href={route('admin.purchase-orders.index')} className="text-sm underline">← Back</Link>
                <h2 className="text-2xl font-bold">{order.order_number}</h2>
                <p>{order.supplier?.name} · {order.status} · Ordered {order.ordered_at} · Total ₱{order.total_cost}</p>

                <table className="w-full text-left text-sm">
                    <thead>
                        <tr>{['Item', 'Ordered', 'Unit Cost', 'Received'].map((h) => <th key={h} className="p-2">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                        {order.items.map((l, i) => (
                            <tr key={l.id} className="border-t border-gray-100 dark:border-gray-700">
                                <td className="p-2">{l.inventory_item?.name ?? 'Removed item'}</td>
                                <td className="p-2">{l.quantity_ordered}</td>
                                <td className="p-2">₱{l.unit_cost}</td>
                                <td className="p-2">
                                    {open ? (
                                        <input type="number" step="any" min="0" required className={`${input} w-28`}
                                            value={form.data.items[i].quantity_received}
                                            onChange={(e) => form.setData('items', form.data.items.map((x, n) =>
                                                n === i ? { ...x, quantity_received: e.target.value } : x))} />
                                    ) : l.quantity_received}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {open && (
                    <div className="flex flex-wrap items-center justify-end gap-3">
                        <Link href={route('admin.purchase-orders.edit', order.id)} className="text-sm underline">Edit</Link>
                        <button type="button" onClick={cancel} className="text-sm text-red-600">Cancel Order</button>
                        <input type="date" className={input} required value={form.data.received_at}
                            onChange={(e) => form.setData('received_at', e.target.value)} />
                        <button disabled={form.processing} className="rounded-md bg-[#1B4332] px-4 py-2 text-sm font-bold text-[#A8E800]">Mark as Received</button>
                    </div>
                )}
            </form>
        </AuthenticatedLayout>
    );
}