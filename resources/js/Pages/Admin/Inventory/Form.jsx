import ResourceForm from '../../../Components/ResourceForm';

const types = [['medication', 'Medication'], ['supply', 'Supply'], ['service', 'Service']];

export default function Form({ item, suppliers }) {
    const fields = [
        ['name', 'Item Name'],
        ['sku', 'SKU'],
        ['type', 'Type', 'select', types, 'medication'],
        ['supplier_id', 'Supplier', 'select', [['', 'None'], ...suppliers.map((s) => [s.id, s.name])]],
        ['unit', 'Unit (pcs, bottle, etc.)'],
        ['unit_price', 'Cost Price', 'number'],
        ['selling_price', 'Selling Price', 'number'],
        ...(item ? [] : [['stock_quantity', 'Initial Stock', 'number', null, 0]]),
        ['reorder_threshold', 'Reorder Level', 'number', null, 0],
        ['expiry_date', 'Expiry Date', 'date'],
        ['description', 'Description', 'textarea'],
        ['is_active', 'Active', 'checkbox', null, true],
    ];

    return <ResourceForm title={item ? 'Edit Item' : 'Add Item'} resource="inventory" record={item} fields={fields} />;
}