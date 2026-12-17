<?php

namespace App\Http\Controllers\Vet;

use App\Models\Prescription;

class PrescriptionController extends VetRecordController
{
    protected string $model = Prescription::class;
    protected string $resource = 'prescriptions';
    protected string $title = 'Prescriptions';
    protected string $dateColumn = 'prescribed_at';
    protected string $mainColumn = 'medication_name';

    protected function fields(): array
    {
        $statuses = ['active', 'completed', 'cancelled'];

        return [
            ['prescribed_at', 'Date prescribed', 'date', ['required', 'date']],
            ['medication_name', 'Medication', 'text', ['required', 'string', 'max:255']],
            ['dosage', 'Dosage', 'text', ['nullable', 'string', 'max:255']],
            ['frequency', 'Frequency', 'text', ['nullable', 'string', 'max:255']],
            ['duration_days', 'Duration (days)', 'number', ['nullable', 'integer', 'min:1', 'max:65535']],
            ['refills_remaining', 'Refills (0 if none)', 'number', ['required', 'integer', 'min:0', 'max:255']],
            ['status', 'Status', 'select', ['required', 'in:' . implode(',', $statuses)], $statuses],
            ['instructions', 'Instructions', 'textarea', ['nullable', 'string']],
        ];
    }
}