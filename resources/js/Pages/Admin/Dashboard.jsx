import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const panel = 'rounded-2xl border border-gray-200 bg-white dark:border-[#24402D] dark:bg-[#11231A]';
const hover = 'transition hover:border-[#5F8F3E] dark:hover:border-[#A8E800]';
const accent = 'text-[#2D6A4F] dark:text-[#A8E800]';
const muted = 'text-gray-500 dark:text-gray-400';
const strong = 'font-semibold text-gray-900 dark:text-white';
const peso = (n) => `₱${Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

const actions = [
    ['pos.index', 'cash-register', 'Open POS'],
    ['admin.purchase-orders.create', 'cart-flatbed', 'New purchase order'],
    ['admin.users.create', 'user-plus', 'Add staff'],
];

const badges = {
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300',
    confirmed: 'bg-green-100 text-green-800 dark:bg-[#A8E800]/15 dark:text-[#C5F24A]',
    completed: 'bg-sky-100 text-sky-800 dark:bg-sky-400/15 dark:text-sky-300',
    paid: 'bg-green-100 text-green-800 dark:bg-[#A8E800]/15 dark:text-[#C5F24A]',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-300',
};

function Badge({ status }) {
    const key = String(status).toLowerCase().replace(' ', '_');

    return (
        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${badges[key] ?? 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300'}`}>
            {key.replace('_', ' ')}
        </span>
    );
}

function List({ title, rows, empty, to, href, render, className = '' }) {
    return (
        <div className={`${panel} overflow-hidden ${className}`}>
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-[#24402D]">
                <h3 className={strong}>{title}</h3>
                <Link href={route(to)} className={`text-sm hover:underline ${accent}`}>View all</Link>
            </div>
            {rows.map((row) => (
                <Link key={row.id} href={href(row)}
                    className="flex items-center justify-between gap-4 border-b border-gray-100 px-5 py-3 text-sm last:border-0 hover:bg-gray-50 dark:border-[#1D3325] dark:hover:bg-white/5">
                    {render(row)}
                </Link>
            ))}
            {!rows.length && <p className={`px-5 py-10 text-center text-sm ${muted}`}>{empty}</p>}
        </div>
    );
}

export default function Dashboard({ stats, monthlyRevenue, appointments, invoices, lowStockItems }) {
    const { user } = usePage().props.auth;

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome, {user.name}</h2>
                    <p className={`text-sm ${muted}`}>
                        {new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {actions.map(([name, icon, label]) => (
                        <Link key={name} href={route(name)}
                            className={`${panel} ${hover} flex items-center gap-2 px-4 py-2 text-sm ${strong}`}>
                            <i className={`fas fa-${icon} ${accent}`} />
                            {label}
                        </Link>
                    ))}
                </div>
            </div>

            <div className="mb-4 grid gap-4 lg:grid-cols-3">
                <Link href={route('admin.reports.financial')}
                    className="flex flex-col justify-between rounded-2xl bg-[#1B4332] p-6 text-white transition hover:bg-[#245740]">
                    <p className="text-sm text-green-100">Revenue this month</p>
                    <p className="my-3 text-4xl font-bold text-[#C5F24A]">{peso(monthlyRevenue)}</p>
                    <p className="text-sm text-green-100">View financial report</p>
                </Link>

                <div className="grid grid-cols-2 gap-4 lg:col-span-2">
                    {Object.entries(stats).map(([label, value]) => (
                        <div key={label} className={`${panel} p-5`}>
                            <p className={`text-sm ${muted}`}>{label}</p>
                            <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid items-start gap-4 lg:grid-cols-2">
                <List title="Today’s appointments" rows={appointments} empty="No appointments today."
                    to="clinic.appointments.index" href={(a) => route('clinic.appointments.edit', a.id)}
                    className="lg:col-span-2"
                    render={(a) => (
                        <>
                            <span className={`w-20 ${strong}`}>{a.time}</span>
                            <span className="flex-1">
                                <span className={`block ${strong}`}>{a.pet}</span>
                                <span className={muted}>{a.client} · {a.staff}</span>
                            </span>
                            <Badge status={a.status} />
                        </>
                    )} />

                <List title="Recent invoices" rows={invoices} empty="No invoices yet."
                    to="clinic.invoices.index" href={(i) => route('clinic.invoices.show', i.id)}
                    render={(i) => (
                        <>
                            <span className="flex-1">
                                <span className={`block ${strong}`}>{i.client}</span>
                                <span className={muted}>{i.number}</span>
                            </span>
                            <span className={strong}>{peso(i.total)}</span>
                            <Badge status={i.status} />
                        </>
                    )} />

                <List title="Low stock" rows={lowStockItems} empty="Stock levels look good."
                    to="admin.inventory.index" href={(i) => route('admin.inventory.show', i.id)}
                    render={(i) => (
                        <>
                            <span className={strong}>{i.name}</span>
                            <span className="font-semibold text-amber-600 dark:text-amber-300">{i.stock_quantity} {i.unit} left</span>
                        </>
                    )} />
            </div>
        </AuthenticatedLayout>
    );
}