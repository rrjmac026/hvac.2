import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const peso = (n) => `₱${Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;
const panel = 'rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-800 dark:border-[#24402D] dark:bg-[#11231A] dark:text-gray-100';
const muted = 'text-gray-500 dark:text-gray-400';
const link = 'font-semibold text-[#2D6A4F] hover:underline dark:text-[#A8E800]';

export default function Show({ invoice }) {
    const { role } = usePage().props.auth.user;
    const balance = invoice.status === 'cancelled' ? 0 : invoice.total - invoice.amount_paid;
    const client = invoice.client ? `${invoice.client.first_name} ${invoice.client.last_name}` : 'Walk-in';

    return (
        <AuthenticatedLayout>
            <Head title={invoice.invoice_number} />
            <div className="mx-auto max-w-4xl space-y-4">
                <div className="flex justify-between text-sm">
                    <Link href={route('clinic.invoices.index')} className={link}>← Back to invoices</Link>
                    {['admin', 'receptionist'].includes(role) && (
                        <a href={route('pos.receipt', invoice.id)} className={link}>Open receipt</a>
                    )}
                </div>

                <div className={panel}>
                    <div className="flex flex-wrap justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold">{invoice.invoice_number}</h2>
                            <p className={muted}>{client} · {new Date(invoice.issued_at).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                            <p className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold capitalize dark:bg-white/10">
                                {invoice.status.replace('_', ' ')}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className={muted}>Balance due</p>
                            <p className="text-3xl font-bold">{peso(balance)}</p>
                        </div>
                    </div>

                    <div className="mt-6 overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className={muted}>
                                <tr>
                                    <th className="py-2 font-medium">Item</th>
                                    <th className="px-3 font-medium">Qty</th>
                                    <th className="px-3 text-right font-medium">Price</th>
                                    <th className="text-right font-medium">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                {invoice.items.map((item) => (
                                    <tr key={item.id} className="border-t border-gray-100 dark:border-[#1D3325]">
                                        <td className="py-3">{item.description}</td>
                                        <td className="px-3">{Number(item.quantity)}</td>
                                        <td className="px-3 text-right">{peso(item.unit_price)}</td>
                                        <td className="text-right">{peso(item.subtotal)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <dl className="ml-auto mt-4 max-w-xs space-y-2 border-t border-gray-200 pt-4 dark:border-[#24402D]">
                        {[
                            ['Subtotal', invoice.subtotal],
                            ['Discount', invoice.discount],
                            ['Tax', invoice.tax],
                            ['Total', invoice.total],
                            ['Paid', invoice.amount_paid],
                        ].map(([label, value]) => (
                            <div key={label} className={`flex justify-between ${label === 'Total' ? 'text-lg font-bold' : ''}`}>
                                <dt>{label}</dt>
                                <dd>{peso(value)}</dd>
                            </div>
                        ))}
                    </dl>

                    {invoice.notes && <p className={`mt-4 whitespace-pre-line ${muted}`}>{invoice.notes}</p>}
                </div>

                <div className={panel}>
                    <h3 className="mb-2 font-bold">Payments</h3>
                    {invoice.payments.map((p) => (
                        <div key={p.id} className="flex justify-between gap-3 border-t border-gray-100 py-3 dark:border-[#1D3325]">
                            <div>
                                <p className="font-semibold capitalize">{p.payment_method.replace('_', ' ')}</p>
                                <p className={muted}>
                                    {new Date(p.paid_at).toLocaleString()}
                                    {p.reference_number && ` · Ref: ${p.reference_number}`}
                                </p>
                            </div>
                            <p className="font-semibold">{peso(p.amount)}</p>
                        </div>
                    ))}
                    {!invoice.payments.length && <p className={muted}>No payments yet.</p>}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}