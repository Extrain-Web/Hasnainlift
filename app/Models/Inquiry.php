<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'reference', 'name', 'phone', 'email', 'company', 'inquiry_type',
    'building_type', 'location', 'floors', 'lifts', 'message', 'status',
])]
class Inquiry extends Model
{
}
