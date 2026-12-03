<?php

namespace Tests\Feature;

use App\Models\EquipmentCategory;
use App\Models\EquipmentPurchaseRequest;
use App\Models\FilmAsset;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PurchaseRequestTest extends TestCase
{
    use RefreshDatabase;

    public function test_customers_can_request_to_purchase_an_asset(): void
    {
        $customer = User::factory()->create();
        $category = EquipmentCategory::create(['name' => 'Camera']);
        $asset = FilmAsset::create([
            'equipment_tag' => 'CAM001',
            'equipment_category_id' => $category->id,
            'daily_rate' => 25,
        ]);

        $this->actingAs($customer)
            ->get(route('purchase-requests.create', $asset))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('purchase-requests/create')
                ->where('asset.id', $asset->id)
                ->where('asset.equipment_tag', 'CAM001'));

        $neededBy = now()->addDays(3)->toDateString();
        $response = $this->post(route('purchase-requests.store'), [
            'film_asset_id' => $asset->id,
            'needed_by' => $neededBy,
            'preferred_payment_method' => 'gcash',
        ]);

        $response->assertRedirect(route('customer-dashboard'));
        $response->assertSessionHas('success');
        $this->assertDatabaseHas('equipment_purchase_requests', [
            'user_id' => $customer->id,
            'film_asset_id' => $asset->id,
            'needed_by' => $neededBy,
            'preferred_payment_method' => 'gcash',
            'status' => 'pending',
        ]);
    }

    public function test_purchase_request_requires_a_future_date_and_supported_payment_method(): void
    {
        $customer = User::factory()->create();
        $category = EquipmentCategory::create(['name' => 'Camera']);
        $asset = FilmAsset::create([
            'equipment_tag' => 'CAM001',
            'equipment_category_id' => $category->id,
            'daily_rate' => 25,
        ]);

        $this->actingAs($customer)
            ->post(route('purchase-requests.store'), [
                'film_asset_id' => $asset->id,
                'needed_by' => now()->subDay()->toDateString(),
                'preferred_payment_method' => 'bank_transfer',
            ])
            ->assertSessionHasErrors(['needed_by', 'preferred_payment_method']);
    }

    public function test_only_admins_can_view_purchase_requests(): void
    {
        $this->actingAs(User::factory()->create())
            ->get(route('purchase-requests.index'))
            ->assertForbidden();

        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();
        $category = EquipmentCategory::create(['name' => 'Camera']);
        $asset = FilmAsset::create([
            'equipment_tag' => 'CAM001',
            'equipment_category_id' => $category->id,
            'daily_rate' => 25,
        ]);
        EquipmentPurchaseRequest::create([
            'user_id' => User::factory()->create()->id,
            'film_asset_id' => $asset->id,
            'needed_by' => '2026-12-10',
            'preferred_payment_method' => 'e_wallet',
        ]);

        $this->actingAs($admin)
            ->get(route('purchase-requests.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('purchase-requests/index')
                ->where('requests.data.0.asset.equipment_tag', 'CAM001')
                ->where('requests.data.0.needed_by', '2026-12-10')
                ->where('requests.data.0.preferred_payment_method', 'e_wallet')
                ->where('requests.data.0.status', 'pending'));
    }

    public function test_customer_sees_their_purchase_request_after_admin_accepts_it(): void
    {
        $customer = User::factory()->create();
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();
        $category = EquipmentCategory::create(['name' => 'Camera']);
        $asset = FilmAsset::create([
            'equipment_tag' => 'CAM001',
            'equipment_category_id' => $category->id,
            'daily_rate' => 25,
        ]);
        $purchaseRequest = EquipmentPurchaseRequest::create([
            'user_id' => $customer->id,
            'film_asset_id' => $asset->id,
            'needed_by' => '2026-12-10',
            'preferred_payment_method' => 'e_wallet',
        ]);

        $this->actingAs($admin)
            ->get(route('dashboard'))
            ->assertInertia(fn ($page) => $page
                ->where('purchaseRequests.0.id', $purchaseRequest->id)
                ->where('purchaseRequests.0.user.email', $customer->email));

        $this->patch(route('purchase-requests.accept', $purchaseRequest))
            ->assertRedirect();

        $this->assertDatabaseHas('equipment_purchase_requests', [
            'id' => $purchaseRequest->id,
            'status' => 'accepted',
        ]);

        EquipmentPurchaseRequest::create([
            'user_id' => User::factory()->create()->id,
            'film_asset_id' => $asset->id,
        ]);

        $this->actingAs($customer)
            ->get(route('customer-dashboard'))
            ->assertInertia(fn ($page) => $page
                ->component('customer-dashboard')
                ->has('purchaseRequests.data', 1)
                ->where('purchaseRequests.data.0.id', $purchaseRequest->id)
                ->where('purchaseRequests.data.0.status', 'accepted')
                ->where('purchaseRequests.data.0.asset.equipment_tag', 'CAM001')
                ->where('purchaseRequests.data.0.needed_by', '2026-12-10')
                ->where('purchaseRequests.data.0.preferred_payment_method', 'e_wallet'));
    }
}
