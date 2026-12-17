<?php

use App\Models\Client;
use App\Models\Pet;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

function vetSetup(): array
{
    $vet    = User::factory()->create(['role' => User::ROLE_VET]);
    $client = Client::create(['first_name' => 'Maria', 'last_name' => 'Santos']);
    $pet    = Pet::create(['client_id' => $client->id, 'name' => 'Rex', 'species' => 'dog']);

    return [$vet, $pet];
}

$resources = [
    'medical-records' => ['vet.medical-records', 'medical_records', [
        'visit_date'      => '2026-12-17',
        'chief_complaint' => 'Limping',
    ]],
    'diagnoses' => ['vet.diagnoses', 'diagnoses', [
        'diagnosed_at' => '2026-12-17',
        'condition'    => 'Arthritis',
        'status'       => 'active',
    ]],
    'prescriptions' => ['vet.prescriptions', 'prescriptions', [
        'prescribed_at'     => '2026-12-17',
        'medication_name'   => 'Amoxicillin',
        'refills_remaining' => 0,
        'status'            => 'active',
    ]],
    'vaccinations' => ['vet.vaccinations', 'vaccinations', [
        'administered_at' => '2026-12-17',
        'vaccine_name'    => 'Rabies',
    ]],
    'lab-results' => ['vet.lab-results', 'lab_results', [
        'test_date' => '2026-12-17',
        'test_name' => 'CBC',
    ]],
];

foreach ($resources as $name => [$base, $table, $payload]) {
    test("vet can open the {$name} index and create pages", function () use ($base) {
        [$vet] = vetSetup();

        $this->actingAs($vet)->get(route("{$base}.index"))->assertOk();
        $this->actingAs($vet)->get(route("{$base}.create"))->assertOk();
    });

    test("vet can add, edit and remove a record in {$name}", function () use ($base, $table, $payload) {
        [$vet, $pet] = vetSetup();
        $data = $payload + ['pet_id' => $pet->id];

        $this->actingAs($vet)
            ->post(route("{$base}.store"), $data)
            ->assertSessionHasNoErrors()
            ->assertRedirect(route("{$base}.index"));

        expect(DB::table($table)->count())->toBe(1);
        $id = DB::table($table)->value('id');

        $this->actingAs($vet)->get(route("{$base}.index"))->assertOk();
        $this->actingAs($vet)->get(route("{$base}.edit", $id))->assertOk();

        $this->actingAs($vet)
            ->put(route("{$base}.update", $id), $data)
            ->assertSessionHasNoErrors()
            ->assertRedirect(route("{$base}.index"));

        $this->actingAs($vet)
            ->delete(route("{$base}.destroy", $id))
            ->assertRedirect(route("{$base}.index"));

        expect(DB::table($table)->count())->toBe(0);
    });
}

test('vet can upload and download a lab result file', function () {
    Storage::fake('local');
    [$vet, $pet] = vetSetup();

    $this->actingAs($vet)->post(route('vet.lab-results.store'), [
        'pet_id'    => $pet->id,
        'test_date' => '2026-12-17',
        'test_name' => 'Blood panel',
        'file'      => UploadedFile::fake()->create('result.pdf', 100, 'application/pdf'),
    ])->assertSessionHasNoErrors();

    $row = DB::table('lab_results')->first();
    expect($row->file_path)->not->toBeNull();
    Storage::disk('local')->assertExists($row->file_path);

    $this->actingAs($vet)->get(route('vet.lab-results.file', $row->id))->assertOk();
});

test('vet dashboard loads', function () {
    [$vet] = vetSetup();

    $this->actingAs($vet)->get(route('dashboard'))->assertOk();
});