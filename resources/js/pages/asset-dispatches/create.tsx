import DispatchForm from '@/components/film/dispatch-form';
import FilmLayout from '@/components/film/film-layout';
import type { AssetOption, DispatchFormData, Production } from '@/types/film';

type Props = {
    selectedAssetId: number | null;
    assets: AssetOption[];
    productions: Production[];
    technicians: string[];
};

export default function AssetDispatchesCreate({ selectedAssetId, assets, productions, technicians }: Props) {
    const initial: DispatchFormData = {
        film_asset_id: selectedAssetId ? String(selectedAssetId) : '',
        production_title: '',
        director_name: '',
        technician_assigned: '',
        checkout_date: '',
        expected_return: '',
    };

    return (
        <FilmLayout title="New dispatch">
            <DispatchForm
                action="/asset-dispatches"
                method="post"
                initial={initial}
                assets={assets}
                productions={productions}
                technicians={technicians}
                submitLabel="Save dispatch"
            />
        </FilmLayout>
    );
}
