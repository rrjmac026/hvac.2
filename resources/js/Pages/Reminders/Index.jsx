import { Head, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Pagination from '../../Components/Pagination';

const panel = 'rounded-2xl border border-gray-200 bg-white dark:border-[#24402D] dark:bg-[#11231A]';
const input = 'mt-1 w-full rounded-lg border-gray-300 text-sm dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white dark:[color-scheme:dark]';
const muted = 'text-gray-500 dark:text-gray-400';
const icons = { appointment: 'calendar-check', vaccination: 'syringe', follow_up: 'stethoscope', reorder: 'box-open' };

const badges = {
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300',
    sent: 'bg-green-100 text-green-800 dark:bg-[#A8E800]/15 dark:text-[#C5F24A]',
    failed: 'bg-red-100 text-red-800 dark:bg-red-400/15 dark:text-red-300',
};

function Field({ label, error, children }) {
    return (
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200">
            {label}
            {children}
            {error && <span className="font-normal text-red-600 dark:text-red-300">{error}</span>}
        </label>
    );
}

export default function Index({ reminders, clients }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        client_id: '', type: 'appointment', channel: 'sms', message: '', scheduled_at: '',
    });
    const bind = (key) => ({ className: input, value: data[key], onChange: (e) => setData(key, e.target.value) });

    const save = (e) => {
        e.preventDefault();
        post(route('clinic.reminders.store'), { preserveScroll: true, onSuccess: () => reset() });
    };
    const remove = (id) =>
        confirm('Remove this reminder?') && router.delete(route('clinic.reminders.destroy', id), { preserveScroll: true });

    return (
        <AuthenticatedLayout>
            <Head title="Reminders" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Reminders</h2>
            <p className={`mb-6 text-sm ${muted}`}>Schedule SMS and email reminders for clients</p>

            <div className="grid items-start gap-4 lg:grid-cols-3">
                <form onSubmit={save} className={`${panel} space-y-4 p-5`}>
                    <h3 className="font-bold text-gray-900 dark:text-white">New reminder</h3>
                    <Field label="Client" error={errors.client_id}>
                        <select required {...bind('client_id')}>
                            <option value="">Select client</option>
                            {clients.map((c) => <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>)}
                        </select>
                    </Field>
                    <div className="grid grid-cols-2 gap-3">
                        <Field label="Type" error={errors.type}>
                            <select {...bind('type')}>
                                <option value="appointment">Appointment</option>
                                <option value="vaccination">Vaccination</option>
                                <option value="follow_up">Follow up</option>
                                <option value="reorder">Reorder</option>
                            </select>
                        </Field>
                        <Field label="Send by" error={errors.channel}>
                            <select {...bind('channel')}>
                                <option value="sms">SMS</option>
                                <option value="email">Email</option>
                            </select>
                        </Field>
                    </div>
                    <Field label="Date and time" error={errors.scheduled_at}>
                        <input required type="datetime-local" {...bind('scheduled_at')} />
                    </Field>
                    <Field label="Message" error={errors.message}>
                        <textarea required rows="4" {...bind('message')} />
                    </Field>
                    <button disabled={processing}
                        className="w-full rounded-full bg-[#2D6A4F] py-2 text-sm font-semibold text-white hover:bg-[#245740] disabled:opacity-50">
                        Save reminder
                    </button>
                </form>

                <div className="lg:col-span-2">
                    <div className="space-y-3">
                        {reminders.data.map((r) => (
                            <div key={r.id} className={`${panel} flex gap-4 p-4 text-sm`}>
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[#2D6A4F] dark:bg-[#A8E800]/10 dark:text-[#A8E800]">
                                    <i className={`fas fa-${icons[r.type] ?? 'bell'}`} />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="font-semibold text-gray-900 dark:text-white">{r.client?.first_name} {r.client?.last_name}</p>
                                        <span className={`rounded-full px-3 py-0.5 text-xs font-semibold capitalize ${badges[r.status] ?? 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300'}`}>
                                            {r.status}
                                        </span>
                                    </div>
                                    <p className="mt-1 whitespace-pre-line break-words text-gray-700 dark:text-gray-300">{r.message}</p>
                                    <p className={`mt-2 text-xs ${muted}`}>
                                        <span className="capitalize">{r.type.replace('_', ' ')}</span>
                                        {' · '}{r.channel === 'sms' ? 'SMS' : 'Email'}
                                        {' · '}{new Date(r.scheduled_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                                    </p>
                                </div>
                                <button onClick={() => remove(r.id)} className="self-start font-semibold text-red-600 hover:underline dark:text-red-300">
                                    Remove
                                </button>
                            </div>
                        ))}
                        {!reminders.data.length && <div className={`${panel} p-12 text-center ${muted}`}>No reminders yet.</div>}
                    </div>
                    <Pagination links={reminders.links} />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}