import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';

export default function ResourceForm({ title, resource, record, fields }) {
    const form = useForm(Object.fromEntries(fields.map(([name, , type, , initial]) => [
        name,
        ['password', 'file'].includes(type) ? '' : record?.[name] ?? initial ?? '',
    ])));
    const input = 'mt-1 block w-full rounded-md border-gray-300 dark:border-gray-700 dark:bg-gray-900';

    const submit = (e) => {
        e.preventDefault();
        form.transform((data) => {
            const clean = { ...data };
            if (!clean.photo_path) delete clean.photo_path;
            if (record) clean._method = 'put';
            return clean;
        });
        form.post(record ? route(`admin.${resource}.update`, record.id) : route(`admin.${resource}.store`));
    };

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <form onSubmit={submit} className="mx-auto max-w-2xl space-y-4 rounded-xl bg-white p-6 shadow dark:bg-gray-800 dark:text-gray-200">
                <h2 className="text-xl font-bold">{title}</h2>
                {fields.map(([name, label, type = 'text', options]) => {
                    const common = {
                        className: input,
                        value: form.data[name],
                        onChange: (e) => form.setData(name, e.target.value),
                    };
                    return (
                        <label key={name} className="block text-sm">
                            {label}
                            {type === 'select' ? (
                                <select {...common}>
                                    {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                                </select>
                            ) : type === 'textarea' ? (
                                <textarea {...common} />
                            ) : type === 'checkbox' ? (
                                <input type="checkbox" className="ml-2 rounded" checked={!!form.data[name]}
                                    onChange={(e) => form.setData(name, e.target.checked)} />
                            ) : type === 'file' ? (
                                <input type="file" accept="image/*" className="mt-1 block"
                                    onChange={(e) => form.setData(name, e.target.files[0])} />
                            ) : (
                                <input type={type} step={type === 'number' ? 'any' : undefined} {...common} />
                            )}
                            {form.errors[name] && <span className="block text-red-600">{form.errors[name]}</span>}
                        </label>
                    );
                })}
                <div className="flex justify-end gap-3">
                    <Link href={route(`admin.${resource}.index`)} className="px-4 py-2 text-sm">Cancel</Link>
                    <button disabled={form.processing} className="rounded-md bg-[#1B4332] px-4 py-2 text-sm font-bold text-[#A8E800]">Save</button>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}