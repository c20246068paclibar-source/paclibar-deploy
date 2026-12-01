<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAssetDispatchRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    // Overlap, rental days and fee are handled in FilmDispatchService.
    public function rules(): array
    {
        return [
            'film_asset_id' => ['required', 'integer', 'exists:film_assets,id'],
            'production_title' => ['required', 'string', 'max:150'],
            'director_name' => ['required', 'string', 'max:100'],
            'technician_assigned' => ['nullable', 'string', 'max:100'],
            'checkout_date' => ['required', 'date'],
            'expected_return' => ['required', 'date', 'after_or_equal:checkout_date'],
        ];
    }

    public function messages(): array
    {
        return [
            'film_asset_id.required' => 'Choose the equipment to dispatch.',
            'film_asset_id.exists' => 'The selected equipment does not exist.',
            'production_title.required' => 'Enter the production title.',
            'director_name.required' => 'Enter the director\'s name.',
            'checkout_date.required' => 'Enter the checkout date.',
            'checkout_date.date' => 'The checkout date is not a valid date.',
            'expected_return.required' => 'Enter the expected return date.',
            'expected_return.after_or_equal' => 'The expected return must be on or after the checkout date.',
        ];
    }
}
