import { useEffect, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';

export default function Show({ client, messages }) {
    const { data, setData, post, processing, errors, reset } = useForm({ body: '' });
    const name = `${client.first_name} ${client.last_name}`;
    const list = useRef(null);

    useEffect(() => {
        list.current.scrollTop = list.current.scrollHeight;
    }, [messages.length]);

    const send = (e) => {
        e.preventDefault();
        if (processing || !data.body.trim()) return;
        post(route('clinic.messages.send', client.id), { preserveScroll: true, onSuccess: () => reset() });
    };

    const onKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
    };

    const day = (value) => new Date(value).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' });

    return (
        <AuthenticatedLayout>
            <Head title={name} />
            <div className="mx-auto max-w-3xl">
                <Link href={route('clinic.messages.index')} className="text-sm font-semibold text-[#2D6A4F] hover:underline dark:text-[#A8E800]">
                    ← Back to messages
                </Link>

                <div className="mt-3 overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[#24402D] dark:bg-[#11231A]">
                    <div className="border-b border-gray-200 px-5 py-4 dark:border-[#24402D]">
                        <h2 className="font-bold text-gray-900 dark:text-white">{name}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{client.phone || client.email}</p>
                    </div>

                    <div ref={list} className="h-[55vh] space-y-3 overflow-y-auto p-5">
                        {messages.map((m, i) => {
                            const mine = m.sender_type === 'user';
                            const newDay = i === 0 || day(m.created_at) !== day(messages[i - 1].created_at);

                            return (
                                <div key={m.id}>
                                    {newDay && <p className="my-3 text-center text-xs text-gray-500 dark:text-gray-400">{day(m.created_at)}</p>}
                                    <div className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${mine ? 'rounded-br-sm bg-[#2D6A4F] text-white' : 'rounded-bl-sm bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-gray-100'}`}>
                                            <p className="whitespace-pre-line break-words">{m.body}</p>
                                            <p className="mt-1 text-right text-xs opacity-60">
                                                {new Date(m.created_at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        {!messages.length && <p className="pt-20 text-center text-sm text-gray-500 dark:text-gray-400">No messages yet.</p>}
                    </div>

                    <form onSubmit={send} className="flex items-end gap-2 border-t border-gray-200 p-4 dark:border-[#24402D]">
                        <textarea rows="2" value={data.body} onChange={(e) => setData('body', e.target.value)} onKeyDown={onKeyDown}
                            placeholder="Type a message"
                            className="flex-1 resize-none rounded-xl border-gray-300 text-sm dark:border-[#24402D] dark:bg-[#0B1A10] dark:text-white" />
                        <button disabled={processing || !data.body.trim()}
                            className="rounded-full bg-[#2D6A4F] px-6 py-2 text-sm font-semibold text-white hover:bg-[#245740] disabled:opacity-50">
                            Send
                        </button>
                    </form>
                </div>
                {errors.body && <p className="mt-2 text-sm text-red-600 dark:text-red-300">{errors.body}</p>}
            </div>
        </AuthenticatedLayout>
    );
}