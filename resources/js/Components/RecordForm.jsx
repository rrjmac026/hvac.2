import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';

const panel = 'rounded-2xl border border-gray-200 bg-white text-gray-900 dark:border-[#24402D] dark:bg-[#11231A] dark:text-gray-100';
const input = 'w-full rounded-lg border-gray-300 text-sm dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white';
const check = 'h-5 w-5 rounded border-gray-300 text-[#2D6A4F] focus:ring-[#2D6A4F] dark:border-[#24402D] dark:bg-[#0B1A10]';
const file = 'block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-[#2D6A4F] file:px-4 file:py-2 file:font-semibold file:text-white';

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

        if (type === 'textarea') return <textarea rows="3" {...props} />;
        if (type === 'file') return <input type="file" className={file} onChange={(e) => setData(name, e.target.files[0])} />;
        if (type === 'checkbox') {
            return <input type="checkbox" className={check} checked={!!data[name]} onChange={(e) => setData(name, e.target.checked)} />;
        }
        if (type === 'select') {
            return (
                <select {...props}>
                    <option value="">Select</option>
                    {options.map((o) => {
                        const [value, text] = Array.isArray(o) ? o : [o, o[0].toUpperCase() + o.slice(1)];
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
            <div className="mx-auto max-w-3xl">
                <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>

                <form onSubmit={save} className={`${panel} grid gap-4 p-5 sm:grid-cols-2`}>
                    {fields.map(([name, label, type = 'text', options]) => (
                        <label key={name} className={`block text-sm ${type === 'textarea' ? 'sm:col-span-2' : ''} ${type === 'checkbox' ? 'flex flex-wrap items-center gap-2 sm:col-span-2' : ''}`}>
                            <span className={`font-semibold ${type === 'checkbox' ? '' : 'mb-1 block'}`}>{label}</span>
                            {control(name, type, options)}
                            {errors[name] && <span role="alert" className="mt-1 block w-full text-red-600 dark:text-red-300">{errors[name]}</span>}
                        </label>
                    ))}
                    <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-4 sm:col-span-2 dark:border-[#24402D]">
                        <Link href={back} className="rounded-full border border-gray-300 px-5 py-2 text-sm font-semibold dark:border-[#24402D]">Cancel</Link>
                        <button disabled={processing} className="rounded-full bg-[#2D6A4F] px-8 py-2 text-sm font-bold text-white hover:bg-[#245740] disabled:opacity-50">
                            {processing ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}