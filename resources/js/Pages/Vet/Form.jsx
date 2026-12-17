import RecordForm from '../../Components/RecordForm';

export default function Form({ record, fields, title, resource }) {
    return (
        <RecordForm
            key={`${resource}-${record?.id ?? 'new'}`}
            title={`${record ? 'Edit' : 'Add'}: ${title}`}
            fields={fields}
            record={record}
            url={record ? route(`vet.${resource}.update`, record.id) : route(`vet.${resource}.store`)}
            back={route(`vet.${resource}.index`)}
        />
    );
}