<?php

namespace Tests\Feature;

use App\Models\AssetDispatch;
use App\Models\EquipmentCategory;
use App\Models\FilmAsset;
use App\Models\Production;
use App\Models\Technician;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page()
    {
        $this->get('/dashboard')->assertRedirect('/login');
    }

    public function test_guests_can_open_the_home_page_with_account_links()
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn ($page) => $page->component('welcome'));
    }

    public function test_authenticated_users_can_visit_the_dashboard()
    {
        $user = User::factory()->create();
        $user->forceFill(['role' => 'admin'])->save();
        $this->actingAs($user);

        $this->get('/dashboard')->assertOk();
    }

    public function test_dashboard_shows_aggregated_stats_and_optimized_dispatch_details()
    {
        $user = User::factory()->create();
        $user->forceFill(['role' => 'admin'])->save();
        $this->actingAs($user);

        $category = EquipmentCategory::create(['name' => 'Camera']);
        $asset = FilmAsset::create([
            'equipment_tag' => 'CAM001',
            'equipment_category_id' => $category->id,
            'daily_rate' => 25,
        ]);
        $production = Production::create([
            'title' => 'Feature Film',
            'director_name' => 'Director',
        ]);
        $technician = Technician::create(['name' => 'Technician']);
        $today = now()->toDateString();

        AssetDispatch::create([
            'film_asset_id' => $asset->id,
            'production_id' => $production->id,
            'technician_id' => $technician->id,
            'checkout_date' => $today,
            'expected_return' => now()->addDay()->toDateString(),
            'rental_days' => 2,
            'total_rental_fee' => 50,
        ]);
        AssetDispatch::create([
            'film_asset_id' => $asset->id,
            'production_id' => $production->id,
            'technician_id' => null,
            'checkout_date' => now()->subDays(3)->toDateString(),
            'expected_return' => now()->subDay()->toDateString(),
            'rental_days' => 2,
            'total_rental_fee' => 25,
        ]);

        $this->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('dashboard')
                ->where('stats.assets', 1)
                ->where('stats.dispatches', 2)
                ->where('stats.out_now', 1)
                ->where('stats.revenue', 75)
                ->has('outNow', 1)
                ->where('outNow.0.asset.category.name', 'Camera')
                ->where('outNow.0.production.title', 'Feature Film')
                ->where('outNow.0.technician.name', 'Technician')
                ->where('recent.0.id', 2)
                ->where('categories.0.assets_count', 1));
    }

    public function test_customers_cannot_visit_the_admin_dashboard()
    {
        $this->actingAs(User::factory()->create());

        $this->get('/dashboard')->assertForbidden();
    }

    public function test_customers_can_view_inventory_but_cannot_manage_it()
    {
        $this->actingAs(User::factory()->create());

        $this->get('/film-assets')->assertOk();
        $this->get('/film-assets/create')->assertForbidden();
        $this->get('/asset-dispatches')->assertForbidden();
    }

    public function test_customers_can_visit_a_dashboard_with_catalog_overview()
    {
        $this->actingAs(User::factory()->create());
        $category = EquipmentCategory::create(['name' => 'Camera']);
        FilmAsset::create([
            'equipment_tag' => 'CAM001',
            'equipment_category_id' => $category->id,
            'daily_rate' => 25,
        ]);

        $this->get('/customer-dashboard')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('customer-dashboard')
                ->where('stats.assets', 1)
                ->where('stats.categories', 1)
                ->where('assets.0.equipment_tag', 'CAM001')
                ->where('assets.0.category.name', 'Camera'));
    }
}
