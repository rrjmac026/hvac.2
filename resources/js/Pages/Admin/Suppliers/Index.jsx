import ResourceIndex from '../../../Components/ResourceIndex';

const columns = [
    ['Supplier', (s) => s.name],
    ['Contact', (s) => s.contact_person],
    ['Email', (s) => s.email],
    ['Phone', (s) => s.phone],
    ['Items', (s) => String(s.inventory_items_count)],
];

export default function Index({ suppliers, filters, stats }) {
    return <ResourceIndex title="Suppliers" resource="suppliers" rows={suppliers} filters={filters} columns={columns} />;
}