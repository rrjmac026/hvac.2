import { Link } from '@inertiajs/react';
import ResourceIndex from '../../../Components/ResourceIndex';

const columns = [
    ['Item', (i) => <Link href={route('admin.inventory.show', i.id)} className="font-semibold hover:underline">{i.name}</Link>],
    ['SKU', (i) => i.sku],
    ['Type', (i) => <span className="capitalize">{i.type}</span>],
    ['Supplier', (i) => i.supplier?.name],
    ['Price', (i) => `₱${Number(i.selling_price).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`],
    ['Stock', (i) => {
        if (i.type === 'service') return null;
        const low = Number(i.stock_quantity) <= Number(i.reorder_threshold);

        return (
            <span className={low ? 'font-bold text-amber-600 dark:text-amber-300' : ''}>
                {Number(i.stock_quantity)} {i.unit}{low && ' (low)'}
            </span>
        );
    }],
];

const extra = [
    ['type', 'All types', [['medication', 'Medication'], ['supply', 'Supply'], ['service', 'Service']]],
    ['low_stock', 'All stock', [['1', 'Low stock only']]],
];

export default function Index({ items, filters }) {
    return <ResourceIndex title="Inventory" resource="inventory" rows={items} filters={filters} columns={columns} extra={extra} />;
}