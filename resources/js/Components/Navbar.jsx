import { useEffect, useRef, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function Navbar({ onToggleSidebar, dark, onToggleDark }) {
    const { user } = usePage().props.auth;
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const role = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    const home = user.role === 'admin' ? route('admin.dashboard') : route('dashboard');

    useEffect(() => {
        const close = (e) => !ref.current.contains(e.target) && setOpen(false);
        document.addEventListener('click', close);
        return () => document.removeEventListener('click', close);
    }, []);

    const logout = () => {
        if (!confirm('Are you sure you want to sign out?')) return;
        const form = document.createElement('form');
        form.method = 'POST';
        form.action = route('logout');
        const token = document.querySelector('meta[name="csrf-token"]').content;
        form.innerHTML = `<input type="hidden" name="_token" value="${token}">`;
        document.body.appendChild(form);
        form.submit();
    };

    return (
        <>
            <div className="nav-fixed-shell">
                <nav className="nav-root">
                    <div className="flex h-full w-full items-center justify-between gap-2 px-3">
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                            <button onClick={onToggleSidebar} className="nav-toggle">
                                <i className="fas fa-bars-staggered" />
                            </button>
                            <a href={home} className="nav-logo-wrap">
                                <img src="/assets/app_logo.png" alt="Logo" className="nav-logo-img" />
                                <div className="nav-logo-text">
                                    <span className="nav-logo-name">Highland Vets <span className="accent">Clinic</span></span>
                                    <span className="nav-logo-sub">Veterinary Management</span>
                                </div>
                            </a>
                        </div>

                        <div ref={ref}>
                            <button onClick={() => setOpen(!open)} className="profile-btn">
                                <div className="avatar-circle">{user.initial}</div>
                                <div className="hidden flex-col sm:flex">
                                    <span className="profile-name-text">{user.name}</span>
                                    <span className="profile-role-text">{role}</span>
                                </div>
                                <i className="fas fa-chevron-down chevron-icon" />
                            </button>

                            {open && (
                                <div className="dropdown-panel">
                                    <div className="profile-hero">
                                        <div className="avatar-circle-lg">{user.initial}</div>
                                        <div className="profile-hero-info">
                                            <div className="profile-hero-name">{user.name}</div>
                                            <div className="profile-hero-badge"><i className="fas fa-paw" /> {role}</div>
                                        </div>
                                    </div>
                                    <div className="dropdown-menu-inner">
                                        <a href={route('profile.edit')} className="dropdown-item">
                                            <div className="dropdown-item-icon"><i className="fas fa-user" /></div>
                                            <span className="dropdown-item-label">My Profile</span>
                                        </a>
                                        <button onClick={onToggleDark} className="dropdown-item">
                                            <div className="dropdown-item-icon"><i className={dark ? 'fas fa-sun' : 'fas fa-moon'} /></div>
                                            <span className="dropdown-item-label">{dark ? 'Light Mode' : 'Dark Mode'}</span>
                                        </button>
                                        <button onClick={logout} className="dropdown-item">
                                            <div className="dropdown-item-icon danger"><i className="fas fa-sign-out-alt" /></div>
                                            <span className="dropdown-item-label danger">Sign Out</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </nav>
            </div>
            <div className="nav-spacer" />
        </>
    );
}