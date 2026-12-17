import { Link, useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import { Intro, Field, Button, link, success } from '../../Components/GuestForm';

export default function ForgotPassword({ status }) {
    const form = useForm({ email: '' });
    const submit = (e) => {
        e.preventDefault();
        form.post(route('password.email'));
    };

    return (
        <GuestLayout title="Forgot Password">
            <Intro title="Forgot your password?">Enter your email and we'll send you a reset link.</Intro>
            {status && <p role="status" className={success}>{status}</p>}
            <form onSubmit={submit}>
                <Field form={form} name="email" label="Email" type="email" autoFocus />
                <Button form={form}>Email reset link</Button>
            </form>
            <p className="mt-4 text-center"><Link href={route('login')} className={link}>Back to log in</Link></p>
        </GuestLayout>
    );
}