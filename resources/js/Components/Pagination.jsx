import { Link } from '@inertiajs/react';

export default function Pagination({ links }) {
    return (
        <div className="mt-4 flex flex-wrap gap-1 text-sm">
            {links.map((link, i) => link.url && (
                <Link key={i} href={link.url}
                    className={`rounded border px-3 py-1 ${link.active ? 'bg-[#1B4332] text-white' : 'dark:text-gray-200'}`}>
                    {link.label.replace('&laquo;', '«').replace('&raquo;', '»')}
                </Link>
            ))}
        </div>
    );
}