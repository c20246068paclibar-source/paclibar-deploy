<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateFilmAssetRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('equipment_tag')) {
            $this->merge([
                'equipment_tag' => strtoupper(preg_replace('/\s+/', '', (string) $this->input('equipment_tag'))),
            ]);
        }
    }

    public function rules(): array
    {
        return [
            'equipment_tag' => [
                'required', 'string', 'max:30', 'regex:/^[A-Z0-9\-_]+$/',
                Rule::unique('film_assets', 'equipment_tag')->ignore($this->route('film_asset')),
            ],
            'category_name' => ['required', 'string', 'max:60'],
            'daily_rate' => ['required', 'numeric', 'min:0.01', 'max:99999999.99'],
        ];
    }

    public function messages(): array
    {
        return [
            'equipment_tag.required' => 'Enter the equipment tag.',
            'equipment_tag.regex' => 'The equipment tag may only contain letters, digits, hyphens and underscores.',
            'equipment_tag.unique' => 'That equipment tag is already used by another asset.',
            'category_name.required' => 'Enter the equipment category.',
            'daily_rate.required' => 'Enter the daily rate.',
            'daily_rate.numeric' => 'The daily rate must be a number.',
            'daily_rate.min' => 'The daily rate must be greater than zero.',
        ];
    }
}
