import AssetForm from '@/components/film/asset-form';
import FilmLayout from '@/components/film/film-layout';
import type { AssetFormData } from '@/types/film';

type Props = {
    assetId: number;
    asset: AssetFormData;
    categories: string[];
};

export default function FilmAssetsEdit({ assetId, asset, categories }: Props) {
    return (
        <FilmLayout title={`Edit equipment #${assetId}`}>
            <AssetForm
                action={`/film-assets/${assetId}`}
                method="put"
                initial={asset}
                categories={categories}
                submitLabel="Save changes"
            />
        </FilmLayout>
    );
}
