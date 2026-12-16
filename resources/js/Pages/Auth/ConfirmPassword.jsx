import { useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import { Field, Button } from '../../Components/Form';

export default function ConfirmPassword() {
    const form = useForm({ password: '' });
    const submit = (e) => {
        e.preventDefault();
        form.post(route('password.confirm'));
    };

    return (
        <GuestLayout title="Confirm Password">
            <p className="mb-4 text-sm">Please confirm your password before continuing.</p>
            <form onSubmit={submit}>
                <Field form={form} name="password" label="Password" type="password" />
                <Button form={form}>Confirm</Button>
            </form>
        </GuestLayout>
    );
}