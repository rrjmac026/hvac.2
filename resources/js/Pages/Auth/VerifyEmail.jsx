import { Link, useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import { Intro, Button, link, success } from '../../Components/GuestForm';

export default function VerifyEmail({ status }) {
    const form = useForm({});
    const submit = (e) => {
        e.preventDefault();
        form.post(route('verification.send'));
    };

    return (
        <GuestLayout title="Verify Email">
            <Intro title="Check your email">Please verify your email using the link we sent you.</Intro>
            {status === 'verification-link-sent' && <p role="status" className={success}>A new link has been sent.</p>}
            <form onSubmit={submit}>
                <Button form={form}>Resend email</Button>
            </form>
            <p className="mt-4 text-center">
                <Link href={route('logout')} method="post" as="button" className={link}>Log out</Link>
            </p>
        </GuestLayout>
    );
}