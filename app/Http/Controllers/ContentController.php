<?php

namespace App\Http\Controllers;

use App\Support\ContentStore;
use Illuminate\Http\JsonResponse;

class ContentController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json((object) ContentStore::all());
    }
}
