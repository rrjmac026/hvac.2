import { Head, Link, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';

const panel = 'rounded-2xl border border-gray-200 bg-white dark:border-[#24402D] dark:bg-[#11231A]';
const hover = 'transition hover:border-[#5F8F3E] dark:hover:border-[#A8E800]';

const badges = {
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300',
    confirmed: 'bg-green-100 text-green-800 dark:bg-[#A8E800]/15 dark:text-[#C5F24A]',
    completed: 'bg-sky-100 text-sky-800 dark:bg-sky-400/15 dark:text-sky-300',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-300',
    no_show: 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300',
};

const frontDesk = [
    ['clinic.appointments.create', 'calendar-plus', 'New appointment'],
    ['clinic.clients.create', 'user-plus', 'Add client'],
    ['clinic.online-bookings.index', 'inbox', 'Review bookings'],
];

const vetActions = [
    ['vet.medical-records.create', 'notes-medical', 'New medical record'],
    ['vet.prescriptions.create', 'pills', 'New prescription'],
    ['vet.lab-results.create', 'flask', 'Add lab result'],
];

function statInfo(label, isVet) {
    const text = label.toLowerCase();
    if (text.includes('appointment')) return ['calendar-check', 'clinic.appointments.index'];
    if (text.includes('booking')) return ['inbox', !isVet && 'clinic.online-bookings.index'];
    if (text.includes('message')) return ['comment-dots', !isVet && 'clinic.messages.index'];
    return ['chart-simple', null];
}

const time = (value) => new Date(value).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

export default function Dashboard({ appointments, stats }) {
    const { user } = usePage().props.auth;
    const isVet = user.role === 'vet';
    const now = new Date();
    const hour = now.getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{greeting}, {user.name}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {(isVet ? vetActions : frontDesk).map(([name, icon, label]) => (
                        <Link key={name} href={route(name)}
                            className={`${panel} ${hover} flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-800 dark:text-gray-100`}>
                            <i className={`fas fa-${icon} text-[#5F8F3E] dark:text-[#A8E800]`} />
                            {label}
                        </Link>
                    ))}
                </div>
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                {stats.map(([label, value]) => {
                    const [icon, target] = statInfo(label, isVet);
                    const Card = target ? Link : 'div';

                    return (
                        <Card key={label} {...(target && { href: route(target) })}
                            className={`${panel} ${target ? hover : ''} flex items-center justify-between p-5`}>
                            <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
                                <p className="mt-1 text-4xl font-bold text-gray-900 dark:text-white">{value}</p>
                            </div>
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-lg text-[#5F8F3E] dark:bg-[#A8E800]/10 dark:text-[#A8E800]">
                                <i className={`fas fa-${icon}`} />
                            </span>
                        </Card>
                    );
                })}
            </div>

            <div className={`${panel} overflow-hidden`}>
                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-[#24402D]">
                    <h3 className="font-bold text-gray-900 dark:text-white">Today’s schedule</h3>
                    <Link href={route('clinic.appointments.index')} className="text-sm text-[#2D6A4F] hover:underline dark:text-[#A8E800]">
                        View all
                    </Link>
                </div>

                {appointments.map((a) => (
                    <Link key={a.id} href={route('clinic.appointments.edit', a.id)}
                        className="flex items-center gap-5 border-b border-gray-100 px-5 py-4 text-sm last:border-0 hover:bg-gray-50 dark:border-[#1D3325] dark:hover:bg-white/5">
                        <span className="w-20 font-bold text-gray-900 dark:text-white">{time(a.scheduled_at)}</span>
                        <span className="flex-1">
                            <span className="block font-semibold text-gray-800 dark:text-gray-100">{a.pet?.name}</span>
                            <span className="text-gray-500 dark:text-gray-400">{a.client?.first_name} {a.client?.last_name}</span>
                        </span>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${badges[a.status] ?? badges.no_show}`}>
                            {a.status.replace('_', ' ')}
                        </span>
                    </Link>
                ))}

                {!appointments.length && (
                    <div className="px-5 py-14 text-center">
                        <i className="fas fa-calendar-day mb-3 text-3xl text-gray-300 dark:text-[#3D6148]" />
                        <p className="font-semibold text-gray-800 dark:text-gray-100">No appointments today</p>
                        <Link href={route('clinic.appointments.create')} className="text-sm text-[#2D6A4F] hover:underline dark:text-[#A8E800]">
                            Schedule one
                        </Link>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}