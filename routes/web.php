<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\AppController;
use App\Http\Controllers\ContentController;
use App\Http\Controllers\InquiryController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Route;

// ---- Public API ----
Route::post('/api/inquiries', [InquiryController::class, 'store'])->middleware('throttle:10,1');
Route::get('/api/reviews', [ReviewController::class, 'index']);
Route::post('/api/reviews', [ReviewController::class, 'store'])->middleware('throttle:5,1');
Route::get('/api/content', [ContentController::class, 'index']);

// ---- Admin API (session login) ----
Route::prefix('api/admin')->group(function () {
    Route::get('me', [Admin\AuthController::class, 'me']);
    Route::post('login', [Admin\AuthController::class, 'login'])->middleware('throttle:20,1');

    Route::middleware('auth')->group(function () {
        Route::post('logout', [Admin\AuthController::class, 'logout']);
        Route::post('password', [Admin\AuthController::class, 'password']);

        Route::get('content', [Admin\ContentController::class, 'index']);
        Route::put('content', [Admin\ContentController::class, 'update']);

        Route::get('media', [Admin\MediaController::class, 'index']);
        Route::post('media', [Admin\MediaController::class, 'store']);
        Route::delete('media/{media}', [Admin\MediaController::class, 'destroy']);

        Route::get('inquiries', [Admin\InquiryController::class, 'index']);
        Route::patch('inquiries/{inquiry}', [Admin\InquiryController::class, 'update']);
        Route::delete('inquiries/{inquiry}', [Admin\InquiryController::class, 'destroy']);

        Route::get('reviews', [Admin\ReviewController::class, 'index']);
        Route::post('reviews', [Admin\ReviewController::class, 'store']);
        Route::patch('reviews/{review}', [Admin\ReviewController::class, 'update']);
        Route::delete('reviews/{review}', [Admin\ReviewController::class, 'destroy']);

        Route::get('stats', Admin\StatsController::class);

        Route::get('users', [Admin\UserController::class, 'index']);
        Route::post('users', [Admin\UserController::class, 'store']);
        Route::delete('users/{user}', [Admin\UserController::class, 'destroy']);
    });
});

Route::get('/sitemap.xml', SitemapController::class);

// The whole website (and the /admin panel) is one React single-page app: every other URL
// returns the same view and React Router shows the right page in the browser.
Route::get('/{any?}', AppController::class)->where('any', '^(?!api/|build/|storage/|uploads/|sitemap\.xml).*$');
