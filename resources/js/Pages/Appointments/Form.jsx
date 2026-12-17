import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const input = 'mt-1 w-full rounded-lg border-gray-300 text-sm disabled:opacity-50 dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white dark:[color-scheme:dark]';

function Field({ label, error, wide, children }) {
    return (
        <label className={`text-sm font-semibold text-gray-700 dark:text-gray-200 ${wide ? 'sm:col-span-2' : ''}`}>
            {label}
            {children}
            {error && <span className="font-normal text-red-600 dark:text-red-300">{error}</span>}
        </label>
    );
}

export default function Form({ appointment, clients, staff }) {
    const { data, setData, post, put, processing, errors } = useForm({
        client_id: appointment?.client_id ?? '',
        pet_id: appointment?.pet_id ?? '',
        user_id: appointment?.user_id ?? '',
        scheduled_at: appointment?.scheduled_at ?? '',
        duration_minutes: appointment?.duration_minutes ?? 30,
        reason: appointment?.reason ?? '',
        notes: appointment?.notes ?? '',
    });
    const pets = clients.find((c) => String(c.id) === String(data.client_id))?.pets ?? [];
    const bind = (key) => ({ className: input, value: data[key], onChange: (e) => setData(key, e.target.value) });
    const title = appointment ? 'Edit appointment' : 'Add appointment';

    const save = (e) => {
        e.preventDefault();
        appointment ? put(route('clinic.appointments.update', appointment.id)) : post(route('clinic.appointments.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <div className="mx-auto max-w-3xl">
                <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>

                <form onSubmit={save}
                    className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2 dark:border-[#24402D] dark:bg-[#11231A]">
                    <Field label="Client" error={errors.client_id}>
                        <select required className={input} value={data.client_id}
                            onChange={(e) => setData((d) => ({ ...d, client_id: e.target.value, pet_id: '' }))}>
                            <option value="">Select client</option>
                            {clients.map((c) => <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>)}
                        </select>
                    </Field>
                    <Field label="Pet" error={errors.pet_id}>
                        <select required disabled={!data.client_id} {...bind('pet_id')}>
                            <option value="">{data.client_id ? 'Select pet' : 'Choose a client first'}</option>
                            {pets.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                    </Field>
                    <Field label="Date and time" error={errors.scheduled_at}>
                        <input required type="datetime-local" {...bind('scheduled_at')} />
                    </Field>
                    <Field label="Duration (minutes)" error={errors.duration_minutes}>
                        <input required type="number" min="5" max="480" {...bind('duration_minutes')} />
                    </Field>
                    <Field label="Assigned staff" error={errors.user_id} wide>
                        <select {...bind('user_id')}>
                            <option value="">Unassigned</option>
                            {staff.map((s) => <option key={s.id} value={s.id}>{s.first_name} {s.last_name} ({s.role})</option>)}
                        </select>
                    </Field>
                    <Field label="Reason" error={errors.reason} wide>
                        <textarea rows="2" {...bind('reason')} />
                    </Field>
                    <Field label="Notes" error={errors.notes} wide>
                        <textarea rows="3" {...bind('notes')} />
                    </Field>

                    <div className="flex justify-end gap-3 sm:col-span-2">
                        <Link href={route('clinic.appointments.index')} className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300">Cancel</Link>
                        <button disabled={processing}
                            className="rounded-full bg-[#2D6A4F] px-6 py-2 text-sm font-semibold text-white hover:bg-[#245740] disabled:opacity-50">
                            Save appointment
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}