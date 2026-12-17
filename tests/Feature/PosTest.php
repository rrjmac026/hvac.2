<?php

use App\Models\InventoryItem;
use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\User;

function makeItem(array $overrides = []): InventoryItem
{
    return InventoryItem::create(array_merge([
        'name'              => 'Test Item',
        'type'              => InventoryItem::TYPE_MEDICATION,
        'unit_price'        => 50,
        'selling_price'     => 100,
        'stock_quantity'    => 10,
        'reorder_threshold' => 2,
        'is_active'         => true,
    ], $overrides));
}

function checkoutPayload(InventoryItem $item, float $quantity, float $price): array
{
    return [
        'items' => [[
            'inventory_item_id' => $item->id,
            'description'       => $item->name,
            'quantity'          => $quantity,
            'unit_price'        => $price,
        ]],
        'payment_method'  => 'card',
    ];
}

test('checkout uses the database selling price, not the submitted price', function () {
    $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);
    $item  = makeItem(['selling_price' => 100]);

    $response = $this->actingAs($admin)
        ->postJson(route('pos.checkout'), checkoutPayload($item, 2, 1));

    $response->assertOk();

    $invoice = Invoice::firstOrFail();
    expect((float) $invoice->total)->toBe(200.0);
    expect((float) InvoiceItem::firstOrFail()->unit_price)->toBe(100.0);
});

test('checkout rejects inactive items', function () {
    $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);
    $item  = makeItem(['is_active' => false]);

    $this->actingAs($admin)
        ->postJson(route('pos.checkout'), checkoutPayload($item, 1, 100))
        ->assertStatus(422);

    expect(Invoice::count())->toBe(0);
});

test('voiding a sale restores stock for physical items', function () {
    $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);
    $item  = makeItem(['stock_quantity' => 10]);

    $this->actingAs($admin)->postJson(route('pos.checkout'), checkoutPayload($item, 3, 100));
    expect((float) $item->fresh()->stock_quantity)->toBe(7.0);

    $invoice = Invoice::firstOrFail();
    $this->actingAs($admin)
        ->patchJson(route('pos.void', $invoice), ['reason' => 'Test void'])
        ->assertOk();

    expect((float) $item->fresh()->stock_quantity)->toBe(10.0);
});

test('voiding a service sale does not change stock', function () {
    $admin   = User::factory()->create(['role' => User::ROLE_ADMIN]);
    $service = makeItem(['type' => InventoryItem::TYPE_SERVICE, 'stock_quantity' => 0]);

    $this->actingAs($admin)->postJson(route('pos.checkout'), checkoutPayload($service, 2, 100));

    $invoice = Invoice::firstOrFail();
    $this->actingAs($admin)
        ->patchJson(route('pos.void', $invoice), ['reason' => 'Test void'])
        ->assertOk();

    expect((float) $service->fresh()->stock_quantity)->toBe(0.0);
});