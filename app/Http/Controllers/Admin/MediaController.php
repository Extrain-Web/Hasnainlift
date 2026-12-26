<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\MediaFile;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class MediaController extends Controller
{
    // extension => [type, max size in KB]
    private const ALLOWED = [
        'jpg' => ['image', 8192], 'jpeg' => ['image', 8192], 'png' => ['image', 8192],
        'webp' => ['image', 8192], 'gif' => ['image', 8192], 'avif' => ['image', 8192],
        'mp4' => ['video', 102400], 'webm' => ['video', 102400], 'mov' => ['video', 102400],
        'pdf' => ['file', 20480],
    ];

    public function index(): JsonResponse
    {
        return response()->json(
            MediaFile::query()->latest('id')->get()->map->toApi()->values()
        );
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate(['file' => ['required', 'file']]);
        $file = $request->file('file');

        $ext = strtolower($file->getClientOriginalExtension());
        if (! isset(self::ALLOWED[$ext])) {
            throw ValidationException::withMessages(['file' => 'Allowed files: JPG, PNG, WEBP, GIF, AVIF, MP4, WEBM, MOV and PDF.']);
        }
        [$type, $maxKb] = self::ALLOWED[$ext];
        if ($file->getSize() > $maxKb * 1024) {
            throw ValidationException::withMessages(['file' => 'This file is too large (maximum '.($maxKb / 1024).' MB for this type).']);
        }

        $baseName = Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME)) ?: 'file';
        $path = now()->format('Y/m').'/'.$baseName.'-'.Str::lower(Str::random(8)).'.'.$ext;
        Storage::disk('uploads')->putFileAs(dirname($path), $file, basename($path));

        $media = MediaFile::create([
            'name' => $file->getClientOriginalName(),
            'path' => $path,
            'type' => $type,
            'mime' => $file->getClientMimeType(),
            'size' => $file->getSize(),
        ]);

        return response()->json($media->toApi(), 201);
    }

    public function destroy(MediaFile $media): JsonResponse
    {
        Storage::disk('uploads')->delete($media->path);
        $media->delete();

        return response()->json(['ok' => true]);
    }
}
