import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const input = 'w-full rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100';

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
    const title = appointment ? 'Edit Appointment' : 'Add Appointment';

    const save = (e) => {
        e.preventDefault();
        appointment ? put(route('clinic.appointments.update', appointment.id)) : post(route('clinic.appointments.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">{title}</h2>

            <form onSubmit={save} className="grid max-w-3xl gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-2 dark:bg-gray-800 dark:text-gray-200">
                <label className="text-sm">Client
                    <select className={input} value={data.client_id}
                        onChange={(e) => setData((d) => ({ ...d, client_id: e.target.value, pet_id: '' }))}>
                        <option value="">Select client</option>
                        {clients.map((c) => <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>)}
                    </select>
                </label>
                <label className="text-sm">Pet
                    <select {...bind('pet_id')}>
                        <option value="">Select pet</option>
                        {pets.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                </label>
                <label className="text-sm">Assigned staff
                    <select {...bind('user_id')}>
                        <option value="">Unassigned</option>
                        {staff.map((s) => <option key={s.id} value={s.id}>{s.first_name} {s.last_name} ({s.role})</option>)}
                    </select>
                </label>
                <label className="text-sm">Date and time
                    <input type="datetime-local" {...bind('scheduled_at')} />
                </label>
                <label className="text-sm">Duration (minutes)
                    <input type="number" {...bind('duration_minutes')} />
                </label>
                <label className="text-sm">Reason
                    <textarea {...bind('reason')} />
                </label>
                <label className="text-sm sm:col-span-2">Notes
                    <textarea {...bind('notes')} />
                </label>
                {Object.values(errors).map((error) => <p key={error} className="text-sm text-red-600 sm:col-span-2">{error}</p>)}
                <div className="flex gap-3 sm:col-span-2">
                    <button disabled={processing} className="rounded-md bg-[#2D6A4F] px-5 py-2 text-sm text-white">Save</button>
                    <Link href={route('clinic.appointments.index')} className="py-2 text-sm">Cancel</Link>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}