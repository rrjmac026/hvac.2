<?php

namespace App\Http\Controllers\Vet;

use App\Models\LabResult;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class LabResultController extends VetRecordController
{
    protected string $model = LabResult::class;
    protected string $resource = 'lab-results';
    protected string $title = 'Lab Results';
    protected string $dateColumn = 'test_date';
    protected string $mainColumn = 'test_name';

    protected function fields(): array
    {
        return [
            ['test_date', 'Test date', 'date', ['required', 'date']],
            ['test_name', 'Test name', 'text', ['required', 'string', 'max:255']],
            ['result_summary', 'Result summary', 'textarea', ['nullable', 'string']],
            ['notes', 'Notes', 'textarea', ['nullable', 'string']],
            ['file', 'File (PDF or image, max 2 MB)', 'file', ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png', 'max:2048']],
        ];
    }

    protected function prepare(Request $request, array $data, $record = null): array
    {
        unset($data['file']);

        if ($request->hasFile('file')) {
            if ($record?->file_path) {
                Storage::disk('local')->delete($record->file_path);
            }
            $data['file_path'] = $request->file('file')->store('lab-results', 'local');
        }

        return $data;
    }

    public function destroy($id)
    {
        $path = LabResult::findOrFail($id)->file_path;

        if ($path) {
            Storage::disk('local')->delete($path);
        }

        return parent::destroy($id);
    }

    public function download($id)
    {
        $path = LabResult::findOrFail($id)->file_path;
        abort_unless($path && Storage::disk('local')->exists($path), 404);

        return Storage::disk('local')->download($path);
    }
}