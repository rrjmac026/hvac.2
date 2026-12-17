import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../../Layouts/AuthenticatedLayout';

const input = 'mt-1 w-full rounded-lg border-gray-300 text-sm dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white dark:[color-scheme:dark]';

export default function Form({ item, suppliers }) {
    const fields = [
        ['name', 'Item name'],
        ['sku', 'SKU'],
        ['type', 'Type', 'select', [['medication', 'Medication'], ['supply', 'Supply'], ['service', 'Service']]],
        ['supplier_id', 'Supplier', 'select', [['', 'None'], ...suppliers.map((s) => [s.id, s.name])]],
        ['unit', 'Unit (pcs, bottle, etc.)'],
        ['unit_price', 'Cost price (₱)', 'number'],
        ['selling_price', 'Selling price (₱)', 'number'],
        ...(item ? [] : [['stock_quantity', 'Initial stock', 'number']]),
        ['reorder_threshold', 'Reorder level', 'number'],
        ['expiry_date', 'Expiry date', 'date'],
        ['description', 'Description', 'textarea'],
    ];
    const defaults = { type: 'medication', stock_quantity: 0, reorder_threshold: 0 };
    const { data, setData, post, put, processing, errors } = useForm({
        ...Object.fromEntries(fields.map(([name, , type]) => {
            const value = item?.[name] ?? defaults[name] ?? '';
            return [name, type === 'date' ? String(value).slice(0, 10) : value];
        })),
        is_active: Boolean(item?.is_active ?? true),
    });
    const title = item ? 'Edit item' : 'Add item';

    const submit = (e) => {
        e.preventDefault();
        item ? put(route('admin.inventory.update', item.id)) : post(route('admin.inventory.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <div className="mx-auto max-w-3xl">
                <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>

                <form onSubmit={submit}
                    className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2 dark:border-[#24402D] dark:bg-[#11231A]">
                    {fields.map(([name, label, type = 'text', options]) => {
                        const props = { className: input, value: data[name], onChange: (e) => setData(name, e.target.value) };

                        return (
                            <label key={name}
                                className={`text-sm font-semibold text-gray-700 dark:text-gray-200 ${type === 'textarea' ? 'sm:col-span-2' : ''}`}>
                                {label}
                                {type === 'select' && (
                                    <select {...props}>
                                        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                                    </select>
                                )}
                                {type === 'textarea' && <textarea rows="3" {...props} />}
                                {!['select', 'textarea'].includes(type) && (
                                    <input type={type} {...(type === 'number' && { min: 0, step: 'any' })} {...props} />
                                )}
                                {errors[name] && <span className="font-normal text-red-600 dark:text-red-300">{errors[name]}</span>}
                            </label>
                        );
                    })}

                    <label className="flex items-center gap-2 text-sm text-gray-700 sm:col-span-2 dark:text-gray-200">
                        <input type="checkbox" className="rounded" checked={data.is_active}
                            onChange={(e) => setData('is_active', e.target.checked)} />
                        Active
                    </label>

                    <div className="flex justify-end gap-3 sm:col-span-2">
                        <Link href={route('admin.inventory.index')} className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300">Cancel</Link>
                        <button disabled={processing}
                            className="rounded-full bg-[#2D6A4F] px-6 py-2 text-sm font-semibold text-white hover:bg-[#245740] disabled:opacity-50">
                            Save item
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}