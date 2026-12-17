import ResourceIndex from '../../../Components/ResourceIndex';

const columns = [
    ['Name', (u) => `${u.last_name}, ${u.first_name}`],
    ['Email', (u) => u.email],
    ['Role', (u) => u.role],
    ['Phone', (u) => u.phone],
];

export default function Index({ users, filters, stats }) {
    return <ResourceIndex title="Staff Accounts" resource="users" rows={users} filters={filters} columns={columns} />;
}