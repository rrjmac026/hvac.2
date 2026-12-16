import { useState } from 'react';
import { usePage } from '@inertiajs/react';
import Navbar from '../Components/Navbar';
import Sidebar from '../Components/Sidebar';

export default function AuthenticatedLayout({ header, children }) {
    const { flash } = usePage().props;
    const [open, setOpen] = useState(window.innerWidth >= 1024);
    const [dark, setDark] = useState(document.documentElement.classList.contains('dark'));

    const toggleDark = () => {
        document.documentElement.classList.toggle('dark', !dark);
        localStorage.setItem('theme', dark ? 'light' : 'dark');
        setDark(!dark);
    };

    return (
        <div className="min-h-screen bg-[#F5F8F0] dark:bg-[#0a1a0f]">
            <Navbar onToggleSidebar={() => setOpen(!open)} dark={dark} onToggleDark={toggleDark} />
            <Sidebar open={open} onClose={() => setOpen(false)} />
            <div className={`transition-all duration-300 ${open ? 'lg:pl-72' : ''}`}>
                {header && <header className="border-b border-green-100 px-6 py-5 dark:border-green-900/40">{header}</header>}
                <main className="p-4 sm:p-6 lg:p-8">
                    {flash?.success && <p className="mb-4 rounded bg-green-100 p-3 text-green-800">{flash.success}</p>}
                    {flash?.error && <p className="mb-4 rounded bg-red-100 p-3 text-red-800">{flash.error}</p>}
                    {children}
                </main>
            </div>
        </div>
    );
}