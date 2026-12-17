import { useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import { Intro, Field, Button } from '../../Components/GuestForm';

export default function ConfirmPassword() {
    const form = useForm({ password: '' });
    const submit = (e) => {
        e.preventDefault();
        form.post(route('password.confirm'), { onFinish: () => form.reset() });
    };

    return (
        <GuestLayout title="Confirm Password">
            <Intro title="Confirm your password">Please confirm your password before continuing.</Intro>
            <form onSubmit={submit}>
                <Field form={form} name="password" label="Password" type="password" autoComplete="current-password" autoFocus />
                <Button form={form}>Confirm</Button>
            </form>
        </GuestLayout>
    );
}