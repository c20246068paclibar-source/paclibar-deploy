<?php

namespace Tests\Feature;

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
}
