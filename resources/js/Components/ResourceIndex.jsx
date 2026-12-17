import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';
import Pagination from './Pagination';

const panel = 'rounded-2xl border border-gray-200 bg-white dark:border-[#24402D] dark:bg-[#11231A]';
const input = 'rounded-full border-gray-300 px-5 text-sm dark:border-[#24402D] dark:bg-[#11231A] dark:text-white';
const button = 'rounded-full bg-[#2D6A4F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#245740]';
const link = 'font-semibold text-[#2D6A4F] hover:underline dark:text-[#A8E800]';
const muted = 'text-gray-500 dark:text-gray-400';

export default function ResourceIndex({ title, resource, rows, filters, columns, extra = [], stats = [] }) {
    const [query, setQuery] = useState({
        search: filters.search ?? '',
        status: filters.status ?? '',
        ...Object.fromEntries(extra.map(([key]) => [key, filters[key] ?? ''])),
    });
    const base = `admin.${resource}`;

    const search = (e) => {
        e.preventDefault();
        router.get(route(`${base}.index`), query, { preserveState: true });
    };
    const remove = (row) => confirm('Remove this record?') && router.delete(route(`${base}.destroy`, row.id));
    const select = (key, label, options) => (
        <select key={key} aria-label={label} className={`${input} pr-10`} value={query[key]}
            onChange={(e) => setQuery({ ...query, [key]: e.target.value })}>
            <option value="">{label}</option>
            {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        </select>
    );

    return (
        <AuthenticatedLayout>
            <Head title={title} />
            <div className="mb-6 flex items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
                <Link href={route(`${base}.create`)} className={button}>Add new</Link>
            </div>

            {stats.length > 0 && (
                <div className="mb-4 grid gap-3 sm:grid-cols-3">
                    {stats.map(([label, value]) => (
                        <div key={label} className={`${panel} p-5`}>
                            <p className={`text-sm ${muted}`}>{label}</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
                        </div>
                    ))}
                </div>
            )}

            <form onSubmit={search} className="mb-4 flex flex-wrap gap-2">
                <input className={`${input} w-full max-w-sm`} placeholder="Search" value={query.search}
                    onChange={(e) => setQuery({ ...query, search: e.target.value })} />
                {select('status', 'All statuses', [['active', 'Active'], ['inactive', 'Inactive']])}
                {extra.map(([key, label, options]) => select(key, label, options))}
                <button className={button}>Filter</button>
            </form>

            <div className={`${panel} overflow-x-auto`}>
                <table className="w-full text-left text-sm text-gray-800 dark:text-gray-100">
                    <thead className={`border-b border-gray-200 dark:border-[#24402D] ${muted}`}>
                        <tr>
                            {columns.map(([label]) => <th key={label} className="px-4 py-3 font-medium">{label}</th>)}
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 text-right font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.data.map((row) => (
                            <tr key={row.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50 dark:border-[#1D3325] dark:hover:bg-white/5">
                                {columns.map(([label, render]) => <td key={label} className="px-4 py-4">{render(row) || '—'}</td>)}
                                <td className="px-4 py-4">
                                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${row.is_active
                                        ? 'bg-green-100 text-green-800 dark:bg-[#A8E800]/15 dark:text-[#C5F24A]'
                                        : 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300'}`}>
                                        {row.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </td>
                                <td className="space-x-4 whitespace-nowrap px-4 py-4 text-right">
                                    <Link href={route(`${base}.show`, row.id)} className={link}>View</Link>
                                    <Link href={route(`${base}.edit`, row.id)} className={link}>Edit</Link>
                                    <button onClick={() => remove(row)} className="font-semibold text-red-600 hover:underline dark:text-red-300">Remove</button>
                                </td>
                            </tr>
                        ))}
                        {!rows.data.length && <tr><td colSpan={columns.length + 2} className={`p-12 text-center ${muted}`}>No records found.</td></tr>}
                    </tbody>
                </table>
            </div>

            <Pagination links={rows.links} />
        </AuthenticatedLayout>
    );
}