import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const peso = (n) => `₱${Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

export default function Show({ invoice }) {
    const { role } = usePage().props.auth.user;
    const balance = invoice.status === 'cancelled' ? 0 : invoice.total - invoice.amount_paid;
    const client = invoice.client ? `${invoice.client.first_name} ${invoice.client.last_name}` : 'Walk-in';
    const card = 'mb-4 rounded-xl bg-white p-4 shadow dark:bg-gray-800 dark:text-gray-200';

    return (
        <AuthenticatedLayout>
            <Head title={invoice.invoice_number} />
            <div className="mb-4 flex justify-between text-sm">
                <Link href={route('clinic.invoices.index')} className="text-green-700 dark:text-green-400">← Back</Link>
                {['admin', 'receptionist'].includes(role) && (
                    <a href={route('pos.receipt', invoice.id)} className="text-green-700 dark:text-green-400">Open receipt</a>
                )}
            </div>

            <div className={card}>
                <h2 className="text-xl font-bold">{invoice.invoice_number}</h2>
                <p>{client} · {new Date(invoice.issued_at).toLocaleDateString()}</p>
                <p className="capitalize">{invoice.status.replace('_', ' ')}</p>
                {invoice.notes && <p className="mt-2 whitespace-pre-line text-sm">{invoice.notes}</p>}
            </div>

            <div className={`${card} overflow-x-auto`}>
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr><th className="py-2">Item</th><th>Qty</th><th>Price</th><th className="text-right">Subtotal</th></tr>
                    </thead>
                    <tbody>
                        {invoice.items.map((item) => (
                            <tr key={item.id} className="border-t border-gray-100 dark:border-gray-700">
                                <td className="py-2">{item.description}</td>
                                <td>{Number(item.quantity)}</td>
                                <td>{peso(item.unit_price)}</td>
                                <td className="text-right">{peso(item.subtotal)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="mt-4 space-y-1 text-right text-sm">
                    <p>Subtotal: {peso(invoice.subtotal)}</p>
                    <p>Discount: {peso(invoice.discount)}</p>
                    <p>Tax: {peso(invoice.tax)}</p>
                    <p className="text-base font-bold">Total: {peso(invoice.total)}</p>
                    <p>Paid: {peso(invoice.amount_paid)}</p>
                    <p>Balance: {peso(balance)}</p>
                </div>
            </div>

            <div className={card}>
                <h3 className="mb-2 font-bold">Payments</h3>
                {invoice.payments.map((p) => (
                    <p key={p.id} className="text-sm capitalize">
                        {new Date(p.paid_at).toLocaleString()} · {p.payment_method} · {peso(p.amount)}
                        {p.reference_number && ` · Ref: ${p.reference_number}`}
                    </p>
                ))}
                {!invoice.payments.length && <p className="text-sm">No payments yet.</p>}
            </div>
        </AuthenticatedLayout>
    );
}