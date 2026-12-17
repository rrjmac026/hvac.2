import { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';

const PHONE = '09XX XXX XXXX';
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5F8F3E]';
const wrap = 'mx-auto w-full max-w-[82rem] px-6';

const services = [
    ['Consultation and records', 'Every visit, diagnosis and treatment plan is kept in one history, so decisions are based on the full picture.'],
    ['Preventive care', 'We keep track of your animal’s vaccinations and when the next dose is due.'],
    ['Diagnostics and medication', 'Laboratory results and prescriptions are recorded alongside each patient’s history.'],
    ['Billing', 'You receive an itemised invoice and can pay with cash, GCash, Maya or card.'],
];

const steps = [
    ['Send a request', 'Tell us about your pet and your preferred date.'],
    ['We confirm', 'Our team reviews the schedule and contacts you.'],
    ['Visit the clinic', 'Bring past vaccine and medical records if you have them.'],
];

export default function Welcome() {
    const user = usePage().props.auth?.user;
    const [active, setActive] = useState(0);

    const book = (
        <Link href={route('book.create')}
            className={`inline-block rounded-full bg-[#9AC31C] px-9 py-5 font-bold tracking-wide shadow-lg shadow-lime-900/10 transition hover:bg-[#AAD62A] ${focus}`}>
            Request an appointment
        </Link>
    );

    return (
        <div className="min-h-screen scroll-smooth bg-white font-['Inter',sans-serif] text-[#111814]">
            <Head title="Highland Vets Animal Clinic">
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
            </Head>

            <nav className={wrap}>
                <div className="flex items-center justify-between gap-6 border-b border-[#111814] py-4">
                    <Link href="/" className={`flex items-center gap-3 text-2xl font-medium ${focus}`}>
                        <img src="/assets/app_logo.png" alt="" className="h-12 w-12" />
                        Highland Vets
                    </Link>
                    <div className="flex items-center gap-10 text-[#66706A]">
                        <a href="#about" className="hidden text-[#6E8F0E] md:block">About clinic</a>
                        <a href="#services" className="hidden hover:text-[#111814] md:block">Services</a>
                        <a href="#visit" className="hidden hover:text-[#111814] md:block">Your visit</a>
                        <Link href={route(user ? 'dashboard' : 'login')} className={`hover:text-[#111814] ${focus}`}>
                            {user ? 'Dashboard' : 'Staff log in'}
                        </Link>
                    </div>
                </div>
            </nav>

            <header id="about" className="relative flex flex-col overflow-hidden md:min-h-[max(40rem,calc(100vh-6rem))]">
                <div aria-hidden="true" className="absolute -right-40 top-16 h-[60rem] w-[60rem] rounded-full bg-[#EAF6EA] blur-3xl" />

                <div className={`${wrap} relative z-10 py-16 md:py-24`}>
                    <h1 className="max-w-[44rem] text-6xl font-medium leading-[1.02] tracking-tight md:text-[clamp(4rem,7vw,8rem)]">
                        We treat every pet like <span className="text-[#9AC31C]">family</span>
                    </h1>
                    <p className="mt-10 max-w-lg text-xl leading-relaxed text-[#4A524D]">
                        Highland Vets has cared for dogs, cats and small animals since 2018.
                    </p>
                    <div className="mt-12 flex flex-wrap items-center gap-12">
                        {book}
                        <a href={`tel:${PHONE.replace(/\s/g, '')}`} className={`text-lg hover:underline ${focus}`}>
                            ✆ Call {PHONE}
                        </a>
                    </div>
                </div>

                <img src="/assets/hero-pets.png" alt="A black dog and an orange and white cat"
                    className="pointer-events-none relative -ml-[12%] w-[125%] max-w-none md:absolute md:-right-[4vw] md:bottom-0 md:ml-0 md:w-[65vw]" />
            </header>

            <section id="services" className="border-y border-[#DDE4DF]">
                <div className={`${wrap} py-24`}>
                    <h2 className="mb-10 text-4xl font-medium">Services</h2>
                    {services.map(([name, text], i) => (
                        <div key={name} className="border-t border-[#DDE4DF]">
                            <button onClick={() => setActive(active === i ? null : i)} aria-expanded={active === i}
                                className={`flex w-full items-center justify-between py-6 text-left text-2xl ${focus}`}>
                                {name}
                                <span aria-hidden="true" className="text-[#6E8F0E]">{active === i ? '−' : '+'}</span>
                            </button>
                            {active === i && <p className="max-w-xl pb-6 text-[#4A524D]">{text}</p>}
                        </div>
                    ))}
                </div>
            </section>

            <section id="visit" className={`${wrap} py-24`}>
                <h2 className="mb-10 text-4xl font-medium">Arranging a visit</h2>
                <ol className="grid gap-8 md:grid-cols-3">
                    {steps.map(([name, detail], i) => (
                        <li key={name} className="border-t-2 border-[#9AC31C] pt-5">
                            <p className="text-lg font-medium">{i + 1}. {name}</p>
                            <p className="mt-2 text-[#4A524D]">{detail}</p>
                        </li>
                    ))}
                </ol>
                <div className="mt-14">{book}</div>
            </section>

            <footer className="bg-[#173B2C] px-6 py-10 text-center text-sm text-[#D5E2DA]">
                © {new Date().getFullYear()} Highland Vets Animal Clinic
            </footer>
        </div>
    );
}