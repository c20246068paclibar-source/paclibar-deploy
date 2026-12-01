import AssetForm from '@/components/film/asset-form';
import FilmLayout from '@/components/film/film-layout';
import type { AssetFormData } from '@/types/film';

const EMPTY: AssetFormData = {
    equipment_tag: '',
    category_name: '',
    daily_rate: '',
};

export default function FilmAssetsCreate({ categories }: { categories: string[] }) {
    return (
        <FilmLayout title="Add equipment">
            <AssetForm
                action="/film-assets"
                method="post"
                initial={EMPTY}
                categories={categories}
                submitLabel="Save equipment"
            />
        </FilmLayout>
    );
}
