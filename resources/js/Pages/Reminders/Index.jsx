import { Head, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';


const input = 'w-full rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100';

export default function Index({ reminders, clients }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        client_id: '', type: 'appointment', channel: 'sms', message: '', scheduled_at: '',
    });
    const bind = (key) => ({ className: input, value: data[key], onChange: (e) => setData(key, e.target.value) });

    const save = (e) => {
        e.preventDefault();
        post(route('clinic.reminders.store'), { onSuccess: () => reset() });
    };
    const remove = (id) => confirm('Remove this reminder?') && router.delete(route('clinic.reminders.destroy', id));

    return (
        <AuthenticatedLayout>
            <Head title="Reminders" />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Reminders</h2>

            <form onSubmit={save} className="mb-4 grid gap-2 rounded-xl bg-white p-4 shadow sm:grid-cols-2 dark:bg-gray-800">
                <select {...bind('client_id')}>
                    <option value="">Select client</option>
                    {clients.map((c) => <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>)}
                </select>
                <select {...bind('type')}>
                    <option value="appointment">Appointment</option>
                    <option value="vaccination">Vaccination</option>
                    <option value="follow_up">Follow up</option>
                    <option value="reorder">Reorder</option>
                </select>
                <select {...bind('channel')}>
                    <option value="sms">SMS</option>
                    <option value="email">Email</option>
                </select>
                <input type="datetime-local" {...bind('scheduled_at')} />
                <textarea placeholder="Message" {...bind('message')} className={`${input} sm:col-span-2`} />
                {Object.values(errors).map((error) => <p key={error} className="text-sm text-red-600 sm:col-span-2">{error}</p>)}
                <button disabled={processing} className="rounded-md bg-[#2D6A4F] py-2 text-sm text-white sm:col-span-2">Save reminder</button>
            </form>

            <div className="rounded-xl bg-white shadow dark:bg-gray-800 dark:text-gray-200">
                {reminders.data.map((r) => (
                    <div key={r.id} className="flex justify-between gap-3 border-b border-gray-100 p-4 text-sm dark:border-gray-700">
                        <div>
                            <p className="font-semibold">{r.client?.first_name} {r.client?.last_name}</p>
                            <p>{r.message}</p>
                            <p className="text-xs capitalize opacity-60">
                                {r.type.replace('_', ' ')} · {r.channel} · {new Date(r.scheduled_at).toLocaleString()} · {r.status}
                            </p>
                        </div>
                        <button onClick={() => remove(r.id)} className="text-red-600">Remove</button>
                    </div>
                ))}
                {!reminders.data.length && <p className="p-8 text-center">No reminders yet.</p>}
            </div>

            <Pagination links={reminders.links} />
        </AuthenticatedLayout>
    );
}