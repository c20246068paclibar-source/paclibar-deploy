<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreFilmAssetRequest;
use App\Http\Requests\UpdateFilmAssetRequest;
use App\Models\EquipmentCategory;
use App\Models\FilmAsset;
use App\Services\FilmDispatchService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FilmAssetController extends Controller
{
    public function __construct(private readonly FilmDispatchService $service)
    {
    }

    public function index(Request $request): Response
    {
        $query = FilmAsset::query()
            ->select(['id', 'equipment_tag', 'equipment_category_id', 'daily_rate'])
            ->with('category:id,name');

        if ($request->user()->isAdmin()) {
            $query->withCount('dispatches');
        }

        $assets = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('film-assets/index', [
            'assets' => $assets,
            'flash' => ['success' => session('success')],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('film-assets/create', [
            'categories' => EquipmentCategory::orderBy('name')->pluck('name'),
        ]);
    }

    public function store(StoreFilmAssetRequest $request): RedirectResponse
    {
        $this->service->createAsset($request->validated());

        return redirect()->route('film-assets.index')->with('success', 'Equipment asset added.');
    }

    public function edit(int $id): Response
    {
        $asset = FilmAsset::query()
            ->select(['id', 'equipment_tag', 'equipment_category_id', 'daily_rate'])
            ->with('category:id,name')
            ->findOrFail($id);

        return Inertia::render('film-assets/edit', [
            'assetId' => $asset->id,
            'asset' => [
                'equipment_tag' => $asset->equipment_tag,
                'category_name' => $asset->category->name,
                'daily_rate' => (string) $asset->daily_rate,
            ],
            'categories' => EquipmentCategory::orderBy('name')->pluck('name'),
        ]);
    }

    public function update(UpdateFilmAssetRequest $request, int $id): RedirectResponse
    {
        $asset = FilmAsset::findOrFail($id);

        $this->service->updateAsset($asset, $request->validated());

        return redirect()->route('film-assets.index')->with('success', 'Equipment asset updated.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $asset = FilmAsset::findOrFail($id);

        $this->service->deleteAsset($asset);

        return redirect()->route('film-assets.index')->with('success', 'Equipment asset deleted.');
    }
}
