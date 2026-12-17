import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

const fields = [
    ['first_name', 'First name', 'text', true],
    ['last_name', 'Last name', 'text', true],
    ['email', 'Email', 'email'],
    ['phone', 'Phone', 'tel'],
    ['address', 'Address', 'textarea'],
    ['city', 'City', 'text'],
    ['notes', 'Notes', 'textarea'],
];

const input = 'mt-1 w-full rounded-lg border-gray-300 text-sm dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white';

export default function Form({ client }) {
    const { data, setData, post, put, processing, errors } = useForm(
        Object.fromEntries(fields.map(([name]) => [name, client?.[name] ?? ''])),
    );
    const title = client ? 'Edit client' : 'Add client';
    const back = client ? route('clinic.clients.show', client.id) : route('clinic.clients.index');

    const submit = (e) => {
        e.preventDefault();
        client ? put(route('clinic.clients.update', client.id)) : post(route('clinic.clients.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <div className="mx-auto max-w-3xl">
                <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>

                <form onSubmit={submit}
                    className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2 dark:border-[#24402D] dark:bg-[#11231A]">
                    {fields.map(([name, label, type, required]) => {
                        const Field = type === 'textarea' ? 'textarea' : 'input';

                        return (
                            <label key={name}
                                className={`text-sm font-semibold text-gray-700 dark:text-gray-200 ${type === 'textarea' ? 'sm:col-span-2' : ''}`}>
                                {label}{required && ' *'}
                                <Field {...(type === 'textarea' ? { rows: 3 } : { type })} required={required} className={input}
                                    value={data[name]} onChange={(e) => setData(name, e.target.value)} />
                                {errors[name] && <span className="font-normal text-red-600 dark:text-red-300">{errors[name]}</span>}
                            </label>
                        );
                    })}

                    <div className="flex justify-end gap-3 sm:col-span-2">
                        <Link href={back} className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300">Cancel</Link>
                        <button disabled={processing}
                            className="rounded-full bg-[#2D6A4F] px-6 py-2 text-sm font-semibold text-white hover:bg-[#245740] disabled:opacity-50">
                            Save client
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}