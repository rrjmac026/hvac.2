<?php

namespace App\Http\Controllers\Vet;

use App\Http\Controllers\Controller;
use App\Models\Pet;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

abstract class VetRecordController extends Controller
{
    protected string $model;
    protected string $resource;
    protected string $title;
    protected string $dateColumn;
    protected string $mainColumn;

    // Each field: [name, label, input type, rules, options]
    abstract protected function fields(): array;

    public function index(Request $request)
    {
        $records = $this->model::with(['pet' => fn ($q) => $q->withTrashed()
                ->with(['client' => fn ($c) => $c->withTrashed()])])
            ->when($request->search, fn ($q, $s) => $q->whereHas('pet', fn ($p) => $p->where('name', 'like', "%{$s}%")))
            ->latest($this->dateColumn)
            ->paginate(15)
            ->withQueryString()
            ->through(fn ($r) => [
                'id'       => $r->id,
                'date'     => $r->{$this->dateColumn}?->format('M d, Y'),
                'main'     => $r->{$this->mainColumn},
                'pet'      => $r->pet?->name,
                'owner'    => $r->pet?->client?->full_name,
                'has_file' => (bool) $r->file_path,
                'can_modify' => $this->canModify($r),
            ]);

        return Inertia::render('Vet/Index', [
            'records'  => $records,
            'filters'  => $request->only('search'),
            'title'    => $this->title,
            'resource' => $this->resource,
        ]);
    }

    public function create()
    {
        return $this->form();
    }

    public function store(Request $request)
    {
        $data = $this->prepare($request, $this->validated($request));
        $this->model::create($data + ['user_id' => $request->user()->id]);

        return $this->done('Record added.');
    }

    public function show($id)
    {
        return redirect()->route("vet.{$this->resource}.edit", $id);
    }

    public function edit($id)
    {
        $record = $this->model::findOrFail($id);
        abort_unless($this->canModify($record), 403);

        return $this->form($record);
    }

    public function update(Request $request, $id)
    {
        $record = $this->model::findOrFail($id);
        abort_unless($this->canModify($record), 403);

        $record->update($this->prepare($request, $this->validated($request, $record), $record));

        return $this->done('Record updated.');
    }

    public function destroy($id)
    {
        $record = $this->model::findOrFail($id);
        abort_unless($this->canModify($record), 403);
        $record->delete();

        return $this->done('Record removed.');
    }

    protected function prepare(Request $request, array $data, $record = null): array
    {
        return $data;
    }

    private function validated(Request $request, $record = null): array
    {
        $pet = Rule::exists('pets', 'id')->where(fn ($q) => $q
            ->where(fn ($w) => $w->whereNull('deleted_at')
                ->orWhere('id', $record?->pet_id)));

        $rules = ['pet_id' => ['required', $pet]];

        return $request->validate($rules);
    }

    private function form($record = null)
    {
        $pets = Pet::withTrashed()
            ->where(fn ($q) => $q->whereNull('deleted_at')->orWhere('id', $record?->pet_id))
            ->with('client')->orderBy('name')->get()
            ->map(fn ($p) => [$p->id, "{$p->name} ({$p->client?->full_name})"]);
        $fields = collect($this->fields())
            ->map(fn ($f) => [$f[0], $f[1], $f[2], $f[4] ?? null])
            ->prepend(['pet_id', 'Pet', 'select', $pets]);

        $values = null;

        if ($record) {
            $values = ['id' => $record->id, 'pet_id' => $record->pet_id];

            foreach ($this->fields() as [$name, , $type]) {
                $value = $type === 'file' ? null : $record->{$name};
                $values[$name] = $value instanceof \DateTimeInterface ? $value->format('Y-m-d') : $value;
            }
        }

        return Inertia::render('Vet/Form', [
            'record'   => $values,
            'fields'   => $fields->values(),
            'title'    => $this->title,
            'resource' => $this->resource,
        ]);
    }

    private function done(string $message)
    {
        return redirect()->route("vet.{$this->resource}.index")->with('success', $message);
    }

    private function canModify($record): bool
    {
        $user = request()->user();

        return $user->role === 'admin' || $record->user_id === $user->id;
    }
}