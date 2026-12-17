import { Link } from '@inertiajs/react';

const base = 'min-w-[2.5rem] rounded-full px-4 py-2 text-center text-sm font-semibold';

export default function Pagination({ links }) {
    // Previous, page 1 and Next make 3 links, so there is only one page
    if (!links || links.length <= 3) return null;

    return (
        <nav aria-label="Pagination" className="mt-6 flex flex-wrap justify-center gap-1">
            {links.map((link, i) => {
                const label = i === 0 ? '‹' : i === links.length - 1 ? '›' : link.label;

                if (!link.url) {
                    return <span key={i} className={`${base} text-gray-400 dark:text-gray-600`}>{label}</span>;
                }

                return (
                    <Link key={i} href={link.url} preserveScroll
                        aria-current={link.active ? 'page' : undefined}
                        className={`${base} ${link.active
                            ? 'bg-[#2D6A4F] text-white'
                            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10'}`}>
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}