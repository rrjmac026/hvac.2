import { Link, useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import { Button } from '../../Components/Form';

export default function VerifyEmail({ status }) {
    const form = useForm({});
    const submit = (e) => {
        e.preventDefault();
        form.post(route('verification.send'));
    };

    return (
        <GuestLayout title="Verify Email">
            <p className="mb-4 text-sm">Please verify your email using the link we sent you.</p>
            {status === 'verification-link-sent' && <p className="mb-4 text-sm text-green-600">A new link has been sent.</p>}
            <form onSubmit={submit} className="flex items-center justify-between">
                <Button form={form}>Resend Email</Button>
                <Link href={route('logout')} method="post" as="button" className="text-sm underline">Log Out</Link>
            </form>
        </GuestLayout>
    );
}