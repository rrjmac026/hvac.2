import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';

const panel = 'rounded-2xl border border-gray-200 bg-white dark:border-[#24402D] dark:bg-[#11231A]';
const muted = 'text-gray-500 dark:text-gray-400';
const strong = 'font-semibold text-gray-900 dark:text-white';

const badges = {
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300',
    approved: 'bg-green-100 text-green-800 dark:bg-[#A8E800]/15 dark:text-[#C5F24A]',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-300',
};

function Booking({ booking: b }) {
    const [rejecting, setRejecting] = useState(false);
    const [reason, setReason] = useState('');
    const [busy, setBusy] = useState(false);

    const owner = `${b.client?.first_name ?? b.first_name ?? ''} ${b.client?.last_name ?? b.last_name ?? ''}`;
    const phone = b.client?.phone ?? b.phone;
    const email = b.client?.email ?? b.email;
    const date = new Date(b.preferred_date);
    const time = b.preferred_time
        ? new Date(`2000-01-01T${b.preferred_time}`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
        : 'Any time';

    const options = {
        preserveScroll: true,
        onStart: () => setBusy(true),
        onFinish: () => setBusy(false),
    };

    const approve = () =>
        confirm('Approve this booking?') && router.patch(route('clinic.online-bookings.approve', b.id), {}, options);

    const reject = (e) => {
        e.preventDefault();
        router.patch(route('clinic.online-bookings.reject', b.id), { rejection_reason: reason }, options);
    };

    return (
        <div className={`${panel} p-5`}>
            <div className="flex flex-wrap items-start gap-5">
                <div className="w-20 rounded-xl bg-green-50 py-3 text-center dark:bg-[#A8E800]/10">
                    <p className="text-sm text-[#2D6A4F] dark:text-[#A8E800]">{date.toLocaleDateString([], { month: 'short' })}</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{date.getDate()}</p>
                </div>

                <div className="min-w-[14rem] flex-1 text-sm">
                    <div className="flex flex-wrap items-center gap-3">
                        <p className={`text-lg ${strong}`}>{b.pet?.name ?? b.pet_name}</p>
                        <span className={muted}>{b.pet?.species ?? b.species}</span>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${badges[b.status]}`}>{b.status}</span>
                        {!b.client_id && <span className={`text-xs ${muted}`}>New client</span>}
                    </div>
                    <p className={`mt-1 ${strong}`}>{owner}</p>
                    <p className={muted}>{[time, phone, email].filter(Boolean).join(' · ')}</p>
                    {b.reason && <p className="mt-3 text-gray-700 dark:text-gray-300">{b.reason}</p>}
                    {b.rejection_reason && <p className="mt-2 text-red-600 dark:text-red-300">Rejected: {b.rejection_reason}</p>}
                </div>

                {b.status === 'pending' && !rejecting && (
                    <div className="flex gap-2">
                        <button onClick={approve} disabled={busy}
                            className="rounded-full bg-[#2D6A4F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#245740] disabled:opacity-50">
                            Approve
                        </button>
                        <button onClick={() => setRejecting(true)} disabled={busy}
                            className="rounded-full border border-red-300 px-5 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 dark:border-red-400/40 dark:text-red-300 dark:hover:bg-red-400/10">
                            Reject
                        </button>
                    </div>
                )}
            </div>

            {b.status === 'pending' && rejecting && (
                <form onSubmit={reject} className="mt-4 flex flex-wrap gap-2">
                    <input autoFocus required maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)}
                        placeholder="Reason for rejection"
                        className="min-w-[12rem] flex-1 rounded-lg border-gray-300 text-sm dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white" />
                    <button disabled={busy} className="rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">
                        Confirm rejection
                    </button>
                    <button type="button" onClick={() => setRejecting(false)} className={`px-3 text-sm ${muted}`}>
                        Cancel
                    </button>
                </form>
            )}
        </div>
    );
}

export default function Index({ bookings }) {
    return (
        <AuthenticatedLayout>
            <Head title="Online Bookings" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Online bookings</h2>
            <p className={`mb-6 text-sm ${muted}`}>Review requests sent from your website.</p>

            <div className="space-y-3">
                {bookings.data.map((b) => <Booking key={b.id} booking={b} />)}
                {!bookings.data.length && <div className={`${panel} p-12 text-center ${muted}`}>No bookings yet.</div>}
            </div>

            <Pagination links={bookings.links} />
        </AuthenticatedLayout>
    );
}