import { Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';

export default function Index({ bookings }) {
    const approve = (id) =>
        confirm('Approve this booking?') && router.patch(route('clinic.online-bookings.approve', id));

    const reject = (id) => {
        const rejection_reason = prompt('Reason for rejection:');
        if (rejection_reason) router.patch(route('clinic.online-bookings.reject', id), { rejection_reason });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Online Bookings" />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Online Bookings</h2>

            <div className="rounded-xl bg-white shadow dark:bg-gray-800 dark:text-gray-200">
                {bookings.data.map((b) => (
                    <div key={b.id} className="flex flex-wrap justify-between gap-3 border-b border-gray-100 p-4 text-sm dark:border-gray-700">
                        <div>
                            <p className="font-semibold">{b.pet?.name} ({b.client?.first_name} {b.client?.last_name})</p>
                            <p>{new Date(b.preferred_date).toLocaleDateString()} {b.preferred_time?.slice(0, 5)}</p>
                            {b.reason && <p>{b.reason}</p>}
                            <p className="capitalize opacity-60">
                                {b.status}{b.rejection_reason && `: ${b.rejection_reason}`}
                            </p>
                        </div>
                        {b.status === 'pending' && (
                            <div className="flex items-center gap-3">
                                <button onClick={() => approve(b.id)} className="text-green-700 dark:text-green-400">Approve</button>
                                <button onClick={() => reject(b.id)} className="text-red-600">Reject</button>
                            </div>
                        )}
                    </div>
                ))}
                {!bookings.data.length && <p className="p-8 text-center">No bookings yet.</p>}
            </div>

            <Pagination links={bookings.links} />
        </AuthenticatedLayout>
    );
}