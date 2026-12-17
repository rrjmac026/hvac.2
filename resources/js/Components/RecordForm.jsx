import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';

const input = 'w-full rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100';

export default function RecordForm({ title, fields, record, url, back }) {
    const hasFile = fields.some(([, , type]) => type === 'file');
    const initial = Object.fromEntries(fields.map(([name, , type]) => [
        name, type === 'file' ? null : record?.[name] ?? (type === 'checkbox' ? true : ''),
    ]));
    if (record && hasFile) initial._method = 'put';

    const { data, setData, post, put, processing, errors } = useForm(initial);

    const save = (e) => {
        e.preventDefault();
        record && !hasFile ? put(url) : post(url);
    };

    const control = (name, type, options) => {
        const props = { className: input, value: data[name], onChange: (e) => setData(name, e.target.value) };

        if (type === 'textarea') return <textarea {...props} />;
        if (type === 'file') return <input type="file" onChange={(e) => setData(name, e.target.files[0])} />;
        if (type === 'checkbox') {
            return <input type="checkbox" checked={data[name]} onChange={(e) => setData(name, e.target.checked)} />;
        }
        if (type === 'select') {
            return (
                <select {...props}>
                    <option value="">Select</option>
                    {options.map((o) => {
                        const [value, text] = Array.isArray(o) ? o : [o, o];
                        return <option key={value} value={value}>{text}</option>;
                    })}
                </select>
            );
        }
        return <input type={type} step="any" {...props} />;
    };

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">{title}</h2>

            <form onSubmit={save} className="grid max-w-3xl gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-2 dark:bg-gray-800 dark:text-gray-200">
                {fields.map(([name, label, type = 'text', options]) => (
                    <label key={name} className="text-sm">
                        <span className="mb-1 block font-semibold">{label}</span>
                        {control(name, type, options)}
                        {errors[name] && <span className="block text-red-600">{errors[name]}</span>}
                    </label>
                ))}
                <div className="flex gap-3 sm:col-span-2">
                    <button disabled={processing} className="rounded-md bg-[#2D6A4F] px-5 py-2 text-sm text-white">Save</button>
                    <Link href={back} className="py-2 text-sm">Cancel</Link>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}