import { Head, Link, usePage } from '@inertiajs/react';
import css from '../../css/welcome.css?inline';

const logo = '/assets/app_logo.png';
const stats = [['2K+', 'Happy Pets'], ['8+', 'Expert Vets'], ['6 yrs', 'In Service'], ['98%', 'Satisfaction']];
const features = [
    ['🏥', 'Medical Records', 'Visit history, diagnoses, lab results and prescriptions in one place.'],
    ['📅', 'Scheduling', 'Organized appointments for every visit.'],
    ['💉', 'Vaccination Tracking', "Keep your pet's vaccine schedule on track."],
    ['💊', 'Digital Prescriptions', 'Dosage, frequency and refill tracking.'],
    ['🧾', 'Billing & Invoicing', 'Clear invoices with cash, GCash, Maya and card payments.'],
    ['💬', 'Client Care', 'Follow-ups and pet health updates from our team.'],
];

export default function Welcome() {
    const user = usePage().props.auth?.user;
    const portal = user
        ? <Link href={route('dashboard')} className="btn-solid">Dashboard →</Link>
        : <Link href={route('login')} className="btn-ghost">Log in</Link>;

    return (
        <>
            <Head title="Highland Vets Animal Clinic" />
            <style>{css}</style>

            <nav className="navbar">
                <div className="nav-inner">
                    <a href="#" className="nav-brand">
                        <img src={logo} alt="Highland Vets" />
                        <div>
                            <div className="brand-name">HIGHLAND <em>VETS</em></div>
                            <div className="brand-sub">Animal Clinic</div>
                        </div>
                    </a>
                    {portal}
                </div>
            </nav>

            <section>
                <div className="hero">
                    <div>
                        <span className="pill a1"><span className="pill-dot" />Trusted Animal Care · Est. 2018</span>
                        <h1 className="hero-title a2">Your Pet Deserves<br /><span className="underline-lime">Highland Care</span></h1>
                        <p className="hero-sub a3">Compassionate veterinary medicine for dogs, cats, and small animals.</p>
                        <div className="hero-actions a4">
                            <a href="#features" className="cta-primary">Learn More</a>
                        </div>
                        <div className="stats-row a5">
                            {stats.map(([num, label]) => (
                                <div key={label} className="stat-box">
                                    <div className="stat-num">{num}</div>
                                    <div className="stat-lbl">{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="hero-right pop">
                        <div className="logo-scene">
                            <div className="logo-glow" />
                            <div className="logo-ring">
                                <div className="logo-ring-inner"><img src={logo} alt="Highland Vets" className="logo-img" /></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features" id="features">
                <div className="features-inner">
                    <h2 className="section-title" style={{ textAlign: 'center' }}>Everything your pet needs,<br /><span>all in one clinic.</span></h2>
                    <div className="features-grid">
                        {features.map(([icon, title, text]) => (
                            <div key={title} className="feat-card">
                                <div className="feat-icon">{icon}</div>
                                <div className="feat-title">{title}</div>
                                <div className="feat-desc">{text}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <footer>
                <div className="footer-inner">
                    <span className="footer-brand-name">HIGHLAND <em>VETS</em></span>
                    <div>© {new Date().getFullYear()} Highland Vets Animal Clinic. All rights reserved.</div>
                </div>
            </footer>
        </>
    );
}