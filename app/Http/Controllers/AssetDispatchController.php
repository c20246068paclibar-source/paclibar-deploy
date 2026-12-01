<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAssetDispatchRequest;
use App\Http\Requests\UpdateAssetDispatchRequest;
use App\Models\AssetDispatch;
use App\Models\FilmAsset;
use App\Models\Production;
use App\Models\Technician;
use App\Services\FilmDispatchService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AssetDispatchController extends Controller
{
    public function __construct(private readonly FilmDispatchService $service)
    {
    }

    public function index(): Response
    {
        $dispatches = AssetDispatch::with(['asset.category', 'production', 'technician']) // need further optimization
            ->latest('checkout_date')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('asset-dispatches/index', [
            'dispatches' => $dispatches,
            'flash' => ['success' => session('success')],
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('asset-dispatches/create', [
            'selectedAssetId' => $request->integer('film_asset_id') ?: null,
        ] + $this->formOptions());
    }

    public function store(StoreAssetDispatchRequest $request): RedirectResponse
    {
        $this->service->createDispatch($request->validated());

        return redirect()->route('asset-dispatches.index')->with('success', 'Dispatch recorded.');
    }

    public function edit(int $id): Response
    {
        $dispatch = AssetDispatch::with(['production', 'technician']) // need further optimization
            ->findOrFail($id);

            //need frther refactor
        return Inertia::render('asset-dispatches/edit', [
            'dispatchId' => $dispatch->id,
            'dispatch' => [
                'film_asset_id' => (string) $dispatch->film_asset_id,
                'production_title' => $dispatch->production->title,
                'director_name' => $dispatch->production->director_name,
                'technician_assigned' => $dispatch->technician?->name ?? '',
                'checkout_date' => $dispatch->getRawOriginal('checkout_date'),
                'expected_return' => $dispatch->getRawOriginal('expected_return'),
            ],
        ] + $this->formOptions());
    }

    public function update(UpdateAssetDispatchRequest $request, int $id): RedirectResponse
    {
        $dispatch = AssetDispatch::findOrFail($id);

        $this->service->updateDispatch($dispatch, $request->validated());

        return redirect()->route('asset-dispatches.index')->with('success', 'Dispatch updated.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $dispatch = AssetDispatch::findOrFail($id);

        $this->service->deleteDispatch($dispatch);

        return redirect()->route('asset-dispatches.index')->with('success', 'Dispatch deleted.');
    }

    //transfer this n ur service class
    private function formOptions(): array
    {
        return [
            'assets' => FilmAsset::query()
                ->with('category')
                ->orderBy('equipment_tag')
                ->get()
                ->map(fn ($asset) => [
                    'id' => $asset->id,
                    'label' => sprintf(
                        '%s - %s (%s/day)',
                        $asset->equipment_tag,
                        $asset->category->name,
                        number_format((float) $asset->daily_rate, 2)
                    ),
                ])
                ->values(),
            'productions' => Production::orderBy('title')->get(['id', 'title', 'director_name']),
            'technicians' => Technician::orderBy('name')->pluck('name'),
        ];
    }
}
