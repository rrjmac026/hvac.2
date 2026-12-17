import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';


const extra = [
    ['role', 'All Roles', [['admin', 'Admin'], ['vet', 'Vet'], ['assistant', 'Assistant'], ['receptionist', 'Receptionist']]],
];

export default function ResourceIndex({ title, resource, rows, filters, columns, extra = [], stats = [] }) {
    const [query, setQuery] = useState({
        search: filters.search ?? '',
        status: filters.status ?? '',
        ...Object.fromEntries(extra.map(([key]) => [key, filters[key] ?? ''])),
    });
    const base = `admin.${resource}`;
    const input = 'rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100';

    const search = (e) => {
        e.preventDefault();
        router.get(route(`${base}.index`), query, { preserveState: true });
    };
    const remove = (row) => confirm('Remove this record?') && router.delete(route(`${base}.destroy`, row.id));

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">{title}</h2>
                <Link href={route(`${base}.create`)} className="rounded-full bg-[#1B4332] px-4 py-2 text-sm font-bold text-[#A8E800]">+ Add</Link>
            </div>
            
            <div className="mb-4 grid gap-3 sm:grid-cols-3">
                {stats.map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-white p-4 shadow dark:bg-gray-800 dark:text-gray-200">
                        <p className="text-2xl font-black">{value}</p>
                        <p className="text-xs uppercase text-gray-500">{label}</p>
                    </div>
                ))}
            </div>

            <form onSubmit={search} className="mb-4 flex flex-wrap gap-2">
                <input className={input} placeholder="Search..." value={query.search}
                    onChange={(e) => setQuery({ ...query, search: e.target.value })} />
                <select className={input} value={query.status}
                    onChange={(e) => setQuery({ ...query, status: e.target.value })}>
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
                {extra.map(([key, label, options]) => (
                    <select key={key} className={input} value={query[key]}
                        onChange={(e) => setQuery({ ...query, [key]: e.target.value })}>
                        <option value="">{label}</option>
                        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                    </select>
                ))}
                <button className="rounded-md bg-[#2D6A4F] px-4 text-sm text-white">Filter</button>
            </form>

            <div className="overflow-x-auto rounded-xl bg-white shadow dark:bg-gray-800 dark:text-gray-200">
                <table className="w-full text-left text-sm">
                    <thead className="border-b text-xs uppercase text-gray-500">
                        <tr>
                            {columns.map(([label]) => <th key={label} className="p-3">{label}</th>)}
                            <th className="p-3">Status</th>
                            <th className="p-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.data.map((row) => (
                            <tr key={row.id} className="border-b border-gray-100 dark:border-gray-700">
                                {columns.map(([label, render]) => <td key={label} className="p-3">{render(row) || '—'}</td>)}
                                <td className="p-3">{row.is_active ? 'Active' : 'Inactive'}</td>
                                <td className="space-x-3 whitespace-nowrap p-3 text-right">

                                    <Link href={route(`${base}.edit`, row.id)} className="text-green-700 dark:text-green-400">Edit</Link>
                                    <Link href={route(`${base}.show`, row.id)} className="text-green-700 dark:text-green-400">View</Link>
                                    <button onClick={() => remove(row)} className="text-red-600">Remove</button>
                                </td>
                            </tr>
                        ))}
                        {!rows.data.length && <tr><td colSpan={columns.length + 2} className="p-8 text-center">No records found.</td></tr>}
                    </tbody>
                </table>
            </div>

            <div className="mt-4 flex flex-wrap gap-1 text-sm">
                {rows.links.map((link, i) => link.url && (
                    <Link key={i} href={link.url}
                        className={`rounded border px-3 py-1 ${link.active ? 'bg-[#1B4332] text-white' : 'dark:text-gray-200'}`}>
                        {link.label.replace('&laquo;', '«').replace('&raquo;', '»')}
                    </Link>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}