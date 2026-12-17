<?php

namespace App\Http\Controllers\Vet;

use App\Models\Vaccination;

class VaccinationController extends VetRecordController
{
    protected string $model = Vaccination::class;
    protected string $resource = 'vaccinations';
    protected string $title = 'Vaccinations';
    protected string $dateColumn = 'administered_at';
    protected string $mainColumn = 'vaccine_name';

    protected function fields(): array
    {
        return [
            ['administered_at', 'Date given', 'date', ['required', 'date']],
            ['vaccine_name', 'Vaccine', 'text', ['required', 'string', 'max:255']],
            ['batch_number', 'Batch number', 'text', ['nullable', 'string', 'max:255']],
            ['next_due_date', 'Next due date', 'date', ['nullable', 'date']],
            ['notes', 'Notes', 'textarea', ['nullable', 'string']],
        ];
    }
}