import DispatchForm from '@/components/film/dispatch-form';
import FilmLayout from '@/components/film/film-layout';
import type { AssetOption, DispatchFormData, Production } from '@/types/film';

type Props = {
    dispatchId: number;
    dispatch: DispatchFormData;
    assets: AssetOption[];
    productions: Production[];
    technicians: string[];
};

export default function AssetDispatchesEdit({ dispatchId, dispatch, assets, productions, technicians }: Props) {
    return (
        <FilmLayout title={`Edit dispatch #${dispatchId}`}>
            <DispatchForm
                action={`/asset-dispatches/${dispatchId}`}
                method="put"
                initial={dispatch}
                assets={assets}
                productions={productions}
                technicians={technicians}
                submitLabel="Save changes"
            />
        </FilmLayout>
    );
}
