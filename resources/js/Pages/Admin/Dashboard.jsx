import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const card = 'rounded-xl bg-white p-5 shadow dark:bg-gray-800 dark:text-gray-200';
const peso = (n) => `₱${Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

function List({ title, rows, empty, render }) {
    return (
        <div className={card}>
            <h3 className="mb-2 font-bold">{title}</h3>
            {rows.map((row) => (
                <div key={row.id} className="flex justify-between gap-3 border-t border-gray-100 py-2 text-sm dark:border-gray-700">
                    {render(row)}
                </div>
            ))}
            {!rows.length && <p className="text-sm text-gray-500">{empty}</p>}
        </div>
    );
}

export default function Dashboard({ stats, monthlyRevenue, appointments, invoices, lowStockItems }) {
    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Dashboard</h2>

            <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-5">
                {[...Object.entries(stats), ['Revenue This Month', peso(monthlyRevenue)]].map(([label, value]) => (
                    <div key={label} className={card}>
                        <p className="text-2xl font-black">{value}</p>
                        <p className="text-xs uppercase text-gray-500">{label}</p>
                    </div>
                ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                <List title="Today's Appointments" rows={appointments} empty="No appointments today."
                    render={(a) => (
                        <>
                            <span>{a.time} · {a.pet} ({a.client})</span>
                            <span>{a.staff} · {a.status}</span>
                        </>
                    )} />
                <List title="Recent Invoices" rows={invoices} empty="No invoices yet."
                    render={(i) => (
                        <>
                            <span>{i.number} · {i.client}</span>
                            <span>{peso(i.total)} · {i.status}</span>
                        </>
                    )} />
                <List title="Low Stock Items" rows={lowStockItems} empty="Stock levels look good."
                    render={(i) => (
                        <>
                            <Link href={route('admin.inventory.show', i.id)} className="underline">{i.name}</Link>
                            <span className="text-orange-600">{i.stock_quantity} {i.unit}</span>
                        </>
                    )} />
            </div>
        </AuthenticatedLayout>
    );
}