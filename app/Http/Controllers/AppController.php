<?php

namespace App\Http\Controllers;

use App\Support\ContentStore;

class AppController extends Controller
{
    // Serves the React app. The saved content is embedded so pages render instantly with the right text.
    public function __invoke()
    {
        return view('app', ['content' => (object) ContentStore::all()]);
    }
}
