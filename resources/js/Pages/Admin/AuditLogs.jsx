import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import { Table } from '../../Components/Report';

export default function AuditLogs({ logs, staff, actions, filters }) {
    const filter = (key, value) =>
        router.get(route('admin.audit-logs.index'), { ...filters, [key]: value }, { preserveState: true });
    const input = 'rounded-md border-gray-300 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100';

    return (
        <AuthenticatedLayout>
            <Head title="Audit Logs" />
            <h2 className="mb-4 text-2xl font-bold text-[#1B4332] dark:text-[#A8E800]">Audit Logs</h2>
            <div className="mb-4 flex flex-wrap gap-2">
                <select className={input} value={filters.user_id ?? ''} onChange={(e) => filter('user_id', e.target.value)}>
                    <option value="">All Staff</option>
                    {staff.map((s) => <option key={s.id} value={s.id}>{s.first_name} {s.last_name}</option>)}
                </select>
                <select className={input} value={filters.action ?? ''} onChange={(e) => filter('action', e.target.value)}>
                    <option value="">All Actions</option>
                    {actions.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
                {['from', 'to'].map((key) => (
                    <input key={key} type="date" className={input} value={filters[key] ?? ''}
                        onChange={(e) => filter(key, e.target.value)} />
                ))}
            </div>
            <Table title="Activity" headers={['Date', 'Staff', 'Action', 'Record', 'IP']}
                rows={logs.data.map((l) => [
                    new Date(l.created_at).toLocaleString(),
                    l.user ? `${l.user.first_name} ${l.user.last_name}` : null,
                    l.action,
                    l.auditable_type ? `${l.auditable_type.split('\\').pop()} #${l.auditable_id}` : null,
                    l.ip_address,
                ])} />
            <div className="flex gap-4 text-sm dark:text-gray-200">
                {logs.prev_page_url && <Link href={logs.prev_page_url}>← Newer</Link>}
                {logs.next_page_url && <Link href={logs.next_page_url}>Older →</Link>}
            </div>
        </AuthenticatedLayout>
    );
}