import { Link } from '@inertiajs/react';
import ResourceIndex from '../../../Components/ResourceIndex';

const columns = [
    ['Item', (i) => <Link href={route('admin.inventory.show', i.id)} className="font-semibold underline">{i.name}</Link>],
    ['SKU', (i) => i.sku],
    ['Type', (i) => i.type],
    ['Supplier', (i) => i.supplier?.name],
    ['Price', (i) => `₱${i.selling_price}`],
    ['Stock', (i) => (
        <span className={Number(i.stock_quantity) <= Number(i.reorder_threshold) ? 'font-bold text-orange-600' : ''}>
            {i.stock_quantity} {i.unit}
        </span>
    )],
];

const extra = [
    ['type', 'All Types', [['medication', 'Medication'], ['supply', 'Supply'], ['service', 'Service']]],
    ['low_stock', 'All Stock', [['1', 'Low stock only']]],
];

export default function Index({ items, filters }) {
    return <ResourceIndex title="Inventory" resource="inventory" rows={items} filters={filters} columns={columns} />;
}