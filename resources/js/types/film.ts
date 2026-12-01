export type Category = { id: number; name: string };

export type FilmAsset = {
    id: number;
    equipment_tag: string;
    daily_rate: string;
    category?: Category;
    dispatches_count?: number;
};

export type Production = { id: number; title: string; director_name: string };
export type Technician = { id: number; name: string };

export type AssetDispatch = {
    id: number;
    film_asset_id: number;
    checkout_date: string;
    expected_return: string;
    rental_days: number;
    total_rental_fee: string;
    asset?: FilmAsset;
    production?: Production;
    technician?: Technician | null;
};

export type PaginationLink = { url: string | null; label: string; active: boolean };

export type Paginated<T> = {
    data: T[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
};

export type AssetFormData = {
    equipment_tag: string;
    category_name: string;
    daily_rate: string;
};

export type DispatchFormData = {
    film_asset_id: string;
    production_title: string;
    director_name: string;
    technician_assigned: string;
    checkout_date: string;
    expected_return: string;
};

export type AssetOption = { id: number; label: string };
