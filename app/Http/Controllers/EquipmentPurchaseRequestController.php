<?php

namespace App\Http\Controllers;

use App\Models\EquipmentPurchaseRequest;
use App\Models\FilmAsset;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class EquipmentPurchaseRequestController extends Controller
{
    public function create(FilmAsset $filmAsset): Response
    {
        $filmAsset->loadMissing('category:id,name');

        return Inertia::render('purchase-requests/create', [
            'asset' => [
                'id' => (int) $filmAsset->getKey(),
                'equipment_tag' => (string) $filmAsset->getAttribute('equipment_tag'),
                'daily_rate' => (string) $filmAsset->daily_rate,
                'category' => $filmAsset->category
                    ? ['id' => $filmAsset->category->id, 'name' => $filmAsset->category->name]
                    : null,
            ],
        ]);
    }

    public function index(): Response
    {
        return Inertia::render('purchase-requests/index', [
            'requests' => EquipmentPurchaseRequest::query()
                ->with([
                    'user:id,name,email',
                    'asset:id,equipment_tag,equipment_category_id',
                    'asset.category:id,name',
                ])
                ->latest()
                ->paginate(10)
                ->withQueryString(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'film_asset_id' => ['required', 'integer', 'exists:film_assets,id'],
            'needed_by' => ['required', 'date', 'after_or_equal:today'],
            'preferred_payment_method' => [
                'required',
                Rule::in(['cash', 'e_wallet', 'gcash']),
            ],
        ]);

        EquipmentPurchaseRequest::create([
            'user_id' => $request->user()->getAuthIdentifier(),
            'film_asset_id' => $validated['film_asset_id'],
            'needed_by' => $validated['needed_by'],
            'preferred_payment_method' => $validated['preferred_payment_method'],
        ]);

        return to_route('customer-dashboard')->with(
            'success',
            'Purchase request sent. An administrator will confirm availability, price, and payment details. No payment was taken.'
        );
    }

    public function accept(EquipmentPurchaseRequest $equipmentPurchaseRequest): RedirectResponse
    {
        $updated = EquipmentPurchaseRequest::query()
            ->whereKey($equipmentPurchaseRequest->getKey())
            ->where('status', 'pending')
            ->update(['status' => 'accepted']);

        abort_unless($updated === 1, 409, 'This purchase request has already been handled.');

        return back()->with('success', 'Purchase request accepted. Follow up with the customer about pricing and payment.');
    }
}
