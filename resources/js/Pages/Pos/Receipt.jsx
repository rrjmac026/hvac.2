import { Head, Link, router } from '@inertiajs/react';
import axios from 'axios';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import { peso } from '../../Components/Report';

export default function Receipt({ invoice }) {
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
            <div className="mx-auto max-w-md rounded-xl bg-white p-6 text-sm shadow dark:bg-gray-800 dark:text-gray-200">
                <h2 className="text-center text-lg font-bold">Highland Vets Clinic</h2>
                <p className="text-center">{invoice.invoice_number} · {new Date(invoice.issued_at).toLocaleDateString()}</p>
                <p className="mb-3 text-center">
                    {invoice.client ? `${invoice.client.first_name} ${invoice.client.last_name}` : 'Walk-in'} · {invoice.status}
                </p>
                {invoice.items.map((l) => (
                    <div key={l.id} className="flex justify-between border-t py-1">
                        <span>{l.description} × {l.quantity}</span>
                        <span>{peso(l.subtotal)}</span>
                    </div>
                ))}
                <div className="mt-2 border-t pt-2 text-right">
                    <p>Subtotal: {peso(invoice.subtotal)}</p>
                    <p>Discount: {peso(invoice.discount)}</p>
                    <p>Tax: {peso(invoice.tax)}</p>
                    <p className="text-lg font-black">Total: {peso(invoice.total)}</p>
                    <p>Paid via {invoice.payments.map((p) => p.payment_method).join(', ')}</p>
                </div>
                <div className="no-print mt-4 flex justify-between">
                    <Link href={route('pos.index')} className="underline">Back to POS</Link>
                    {invoice.status !== 'cancelled' && <button onClick={voidInvoice} className="text-red-600">Void</button>}
                    <button onClick={() => window.print()} className="font-bold">Print</button>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}