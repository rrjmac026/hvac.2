<?php

namespace App\Http\Controllers\Vet;

use App\Models\Diagnosis;

class DiagnosisController extends VetRecordController
{
    protected string $model = Diagnosis::class;
    protected string $resource = 'diagnoses';
    protected string $title = 'Diagnoses';
    protected string $dateColumn = 'diagnosed_at';
    protected string $mainColumn = 'condition';

    protected function fields(): array
    {
        $statuses = ['active', 'resolved', 'chronic'];

        return [
            ['diagnosed_at', 'Date diagnosed', 'date', ['required', 'date']],
            ['condition', 'Condition', 'text', ['required', 'string', 'max:255']],
            ['status', 'Status', 'select', ['required', 'in:' . implode(',', $statuses)], $statuses],
            ['description', 'Description', 'textarea', ['nullable', 'string']],
            ['treatment_plan', 'Treatment plan', 'textarea', ['nullable', 'string']],
            ['follow_up_date', 'Follow-up date', 'date', ['nullable', 'date']],
        ];
    }
}