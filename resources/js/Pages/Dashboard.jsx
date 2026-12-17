import { Head, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';

const card = 'rounded-xl bg-white p-4 shadow dark:bg-gray-800 dark:text-gray-200';

export default function Dashboard({ appointments, stats }) {
    const { user } = usePage().props.auth;

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Welcome, {user.name}</h2>

            <div className="mb-4 grid gap-4 sm:grid-cols-3">
                {stats.map(([label, value]) => (
                    <div key={label} className={card}>
                        <p className="text-xs uppercase opacity-60">{label}</p>
                        <p className="text-3xl font-bold">{value}</p>
                    </div>
                ))}
            </div>

            <div className={card}>
                <h3 className="mb-2 font-bold">Today's schedule</h3>
                {appointments.map((a) => (
                    <p key={a.id} className="border-t border-gray-100 py-2 text-sm dark:border-gray-700">
                        {new Date(a.scheduled_at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                        {' · '}{a.pet?.name} ({a.client?.first_name} {a.client?.last_name}) · {a.status.replace('_', ' ')}
                    </p>
                ))}
                {!appointments.length && <p className="text-sm">No appointments today.</p>}
            </div>
        </AuthenticatedLayout>
    );
}