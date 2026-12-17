import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';


const statuses = ['pending', 'confirmed', 'completed', 'cancelled', 'no_show'];
const input = 'rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100';

export default function Index({ appointments, filters }) {
    const filter = (key, value) =>
        router.get(route('clinic.appointments.index'), { ...filters, [key]: value }, { preserveState: true });
    const { role } = usePage().props.auth.user;

    const setStatus = (id, status) =>
        router.patch(route('clinic.appointments.status', id), { status }, { preserveScroll: true });

    const remove = (id) => confirm('Remove this appointment?') && router.delete(route('clinic.appointments.destroy', id));

    return (
        <AuthenticatedLayout>
            <Head title="Appointments" />
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Appointments</h2>
                <Link href={route('clinic.appointments.create')} className="rounded-full bg-[#1B4332] px-4 py-2 text-sm font-bold text-[#A8E800]">+ Add</Link>
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
                <input type="date" className={input} value={filters.date ?? ''} onChange={(e) => filter('date', e.target.value)} />
                <select className={input} value={filters.status ?? ''} onChange={(e) => filter('status', e.target.value)}>
                    <option value="">All Status</option>
                    {statuses.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </select>
            </div>

            <div className="rounded-xl bg-white shadow dark:bg-gray-800 dark:text-gray-200">
                {appointments.data.map((a) => (
                    <div key={a.id} className="flex flex-wrap justify-between gap-3 border-b border-gray-100 p-4 text-sm dark:border-gray-700">
                        <div>
                            <p className="font-semibold">{new Date(a.scheduled_at).toLocaleString()} · {a.duration_minutes} min</p>
                            <p>{a.pet?.name} ({a.client?.first_name} {a.client?.last_name})</p>
                            <p className="opacity-60">
                                {a.assigned_user ? `${a.assigned_user.first_name} ${a.assigned_user.last_name}` : 'Unassigned'}
                                {a.reason && ` · ${a.reason}`}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <select className={input} value={a.status} onChange={(e) => setStatus(a.id, e.target.value)}>
                                {statuses.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                            </select>
                            <Link href={route('clinic.appointments.edit', a.id)} className="text-green-700 dark:text-green-400">Edit</Link>
                            {role !== 'vet' && (
                                <button onClick={() => remove(a.id)} className="text-red-600">Remove</button>
                            )}
                        </div>
                    </div>
                ))}
                {!appointments.data.length && <p className="p-8 text-center">No appointments found.</p>}
            </div>

            <Pagination links={appointments.links} />
        </AuthenticatedLayout>
    );
}