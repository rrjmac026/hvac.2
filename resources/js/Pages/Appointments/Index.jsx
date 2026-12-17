import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';

const statuses = ['pending', 'confirmed', 'completed', 'cancelled', 'no_show'];
const input = 'rounded-full border-gray-300 px-5 text-sm dark:border-[#24402D] dark:bg-[#11231A] dark:text-white dark:[color-scheme:dark]';
const panel = 'rounded-2xl border border-gray-200 bg-white dark:border-[#24402D] dark:bg-[#11231A]';
const muted = 'text-gray-500 dark:text-gray-400';

const colors = {
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    confirmed: 'bg-green-100 text-green-800 dark:bg-[#24400F] dark:text-[#C5F24A]',
    completed: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
    no_show: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
};

export default function Index({ appointments, filters }) {
    const { role } = usePage().props.auth.user;

    const filter = (key, value) =>
        router.get(route('clinic.appointments.index'), { ...filters, [key]: value }, { preserveState: true });
    const setStatus = (id, status) =>
        router.patch(route('clinic.appointments.status', id), { status }, { preserveScroll: true });
    const remove = (id) => confirm('Remove this appointment?') && router.delete(route('clinic.appointments.destroy', id));

    const day = (value) => new Date(value).toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

    return (
        <AuthenticatedLayout>
            <Head title="Appointments" />
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Appointments</h2>
                    <p className={`text-sm ${muted}`}>Schedule and walk-ins</p>
                </div>
                <Link href={route('clinic.appointments.create')}
                    className="rounded-full bg-[#2D6A4F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#245740]">
                    Add appointment
                </Link>
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-2">
                <input type="date" aria-label="Date" className={input} value={filters.date ?? ''} onChange={(e) => filter('date', e.target.value)} />
                <select aria-label="Status" className={`${input} pr-10 capitalize`} value={filters.status ?? ''} onChange={(e) => filter('status', e.target.value)}>
                    <option value="">All statuses</option>
                    {statuses.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </select>
                {(filters.date || filters.status) && (
                    <Link href={route('clinic.appointments.index')} className={`px-2 text-sm hover:underline ${muted}`}>Clear</Link>
                )}
            </div>

            {appointments.data.map((a, i) => (
                <div key={a.id}>
                    {(i === 0 || day(a.scheduled_at) !== day(appointments.data[i - 1].scheduled_at)) && (
                        <h3 className="mb-2 mt-5 text-sm font-semibold text-[#2D6A4F] dark:text-[#A8E800]">{day(a.scheduled_at)}</h3>
                    )}
                    <div className={`${panel} mb-2 flex flex-wrap items-center gap-5 p-4 text-sm`}>
                        <div className="w-20">
                            <p className="font-bold text-gray-900 dark:text-white">
                                {new Date(a.scheduled_at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                            </p>
                            <p className={muted}>{a.duration_minutes} min</p>
                        </div>
                        <div className="min-w-[12rem] flex-1">
                            <p className="font-semibold text-gray-900 dark:text-white">
                                {a.pet?.name} <span className={`font-normal ${muted}`}>· {a.client?.first_name} {a.client?.last_name}</span>
                            </p>
                            <p className={muted}>
                                {a.assigned_user ? `${a.assigned_user.first_name} ${a.assigned_user.last_name}` : 'Unassigned'}
                                {a.reason && ` · ${a.reason}`}
                            </p>
                        </div>
                        <select aria-label="Appointment status" value={a.status} onChange={(e) => setStatus(a.id, e.target.value)}
                            className={`rounded-full border-0 py-1.5 pl-4 pr-9 text-xs font-semibold capitalize ${colors[a.status]}`}>
                            {statuses.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                        </select>
                        <Link href={route('clinic.appointments.edit', a.id)} className="font-semibold text-[#2D6A4F] hover:underline dark:text-[#A8E800]">Edit</Link>
                        {role !== 'vet' && (
                            <button onClick={() => remove(a.id)} className="font-semibold text-red-600 hover:underline dark:text-red-300">Remove</button>
                        )}
                    </div>
                </div>
            ))}
            {!appointments.data.length && <div className={`${panel} p-12 text-center ${muted}`}>No appointments found.</div>}

            <Pagination links={appointments.links} />
        </AuthenticatedLayout>
    );
}