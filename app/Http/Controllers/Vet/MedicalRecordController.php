<?php

namespace App\Http\Controllers\Vet;

use App\Models\MedicalRecord;

class MedicalRecordController extends VetRecordController
{
    protected string $model = MedicalRecord::class;
    protected string $resource = 'medical-records';
    protected string $title = 'Medical Records';
    protected string $dateColumn = 'visit_date';
    protected string $mainColumn = 'chief_complaint';

    protected function fields(): array
    {
        return [
            ['visit_date', 'Visit date', 'date', ['required', 'date']],
            ['chief_complaint', 'Chief complaint', 'textarea', ['nullable', 'string']],
            ['physical_exam_notes', 'Physical exam', 'textarea', ['nullable', 'string']],
            ['treatment_notes', 'Treatment', 'textarea', ['nullable', 'string']],
            ['follow_up_date', 'Follow-up date', 'date', ['nullable', 'date']],
            ['follow_up_notes', 'Follow-up notes', 'textarea', ['nullable', 'string']],
        ];
    }
}