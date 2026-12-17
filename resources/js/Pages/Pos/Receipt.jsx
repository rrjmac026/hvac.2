import { Head, Link, router } from '@inertiajs/react';
import axios from 'axios';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import { peso } from '../../Components/Report';

const line = 'border-t border-dashed border-gray-300 dark:border-[#31513B] print:border-gray-400';
const secondary = 'rounded-full border border-gray-300 px-5 py-2 font-semibold dark:border-[#31513B]';

export default function Receipt({ invoice }) {
    const voided = invoice.status === 'cancelled';

    const voidInvoice = async () => {
        const reason = prompt('Reason for voiding this invoice?');
        if (!reason) return;
        try {
            await axios.patch(route('pos.void', invoice.id), { reason });
            router.reload();
        } catch (err) {
            alert(err.response?.data?.message ?? 'Void failed.');
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={invoice.invoice_number} />
            <div className="mx-auto max-w-md">
                <div className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-900 dark:border-[#24402D] dark:bg-[#11231A] dark:text-gray-100 print:border-0 print:!bg-white print:!text-black">
                    <div className="mb-4 text-center">
                        <img src="/assets/app_logo.png" alt="" className="mx-auto mb-2 h-14 w-14 rounded-full bg-white" />
                        <h2 className="text-lg font-bold">Highland Vets Animal Clinic</h2>
                        <p>{invoice.invoice_number}</p>
                        <p className="opacity-60">{new Date(invoice.issued_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
                        <p>{invoice.client ? `${invoice.client.first_name} ${invoice.client.last_name}` : 'Walk-in'}</p>
                        {voided && <p className="mt-2 text-xl font-bold text-red-600">VOIDED</p>}
                    </div>

                    {invoice.items.map((l) => (
                        <div key={l.id} className={`${line} flex justify-between gap-3 py-2`}>
                            <span>
                                {l.description}
                                <span className="block opacity-60">{Number(l.quantity)} × {peso(l.unit_price)}</span>
                            </span>
                            <span>{peso(l.subtotal)}</span>
                        </div>
                    ))}

                    <div className={`${line} space-y-1 pt-3`}>
                        {[['Subtotal', invoice.subtotal], ['Discount', invoice.discount], ['Tax', invoice.tax]].map(([label, value]) => (
                            <p key={label} className="flex justify-between"><span>{label}</span><span>{peso(value)}</span></p>
                        ))}
                        <p className="flex justify-between text-xl font-bold"><span>Total</span><span>{peso(invoice.total)}</span></p>
                        <p className="flex justify-between capitalize">
                            <span>Paid via</span>
                            <span>{invoice.payments.map((p) => p.payment_method).join(', ') || '—'}</span>
                        </p>
                    </div>
                    <p className="mt-5 text-center opacity-60">Thank you for trusting us with your pet.</p>
                </div>

                <div className="no-print mt-4 flex flex-wrap justify-between gap-2 text-sm text-gray-800 print:hidden dark:text-gray-100">
                    <Link href={route('pos.index')} className={secondary}>Back to POS</Link>
                    {!voided && <button onClick={voidInvoice} className={`${secondary} text-red-600 dark:text-red-300`}>Void</button>}
                    <button onClick={() => window.print()} className="rounded-full bg-[#2D6A4F] px-6 py-2 font-semibold text-white">Print</button>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}