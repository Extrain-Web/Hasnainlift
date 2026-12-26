<?php

namespace App\Http\Controllers;

use App\Support\ContentStore;

class SitemapController extends Controller
{
    // Used until the list is saved in the admin; same names as resources/js/content/groups/services.js
    private const DEFAULT_SERVICES = [
        'New Installation', 'Maintenance (AMC)', 'Modernization', 'Spare Parts', '24/7 Emergency Support',
        'Safety Inspection', 'Design & Consultation', 'Cabin Renovation', 'Glass & Capsule Shaft Work',
        'Regular Lift Servicing', 'Customised Lift Solutions', 'After-Sales Support',
    ];

    // /sitemap.xml — built-in pages + visible custom pages created in the admin
    public function __invoke()
    {
        $base = rtrim(request()->getSchemeAndHttpHost(), '/');
        $paths = ['/', '/about', '/products', '/services', '/drawings', '/projects', '/media', '/contact'];

        $content = ContentStore::all();
        $paths = [
            ...$paths,
            ...$this->detailPaths($content, 'products.items', 'name', '/products', 'products.detail.show', [], 'no'),
            ...$this->detailPaths($content, 'services.offer.items', 'title', '/services', 'services.detail.show', self::DEFAULT_SERVICES),
        ];

        foreach ((array) ($content['pages.custom'] ?? []) as $page) {
            $slug = trim((string) ($page['slug'] ?? ''), '/ ');
            if ($slug !== '' && ($page['show'] ?? 'yes') !== 'no') {
                $paths[] = '/'.strtolower($slug);
            }
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
        foreach (array_unique($paths) as $path) {
            $xml .= '<url><loc>'.e($base.$path).'</loc></url>';
        }
        $xml .= '</urlset>';

        return response($xml, 200, ['Content-Type' => 'application/xml']);
    }

    // Same address rules as resources/js/lib/details.js
    private function detailPaths(array $content, string $key, string $nameKey, string $base, string $showKey, array $defaults, string $showDefault = 'yes'): array
    {
        if (($content[$showKey] ?? $showDefault) === 'no') {
            return [];
        }

        $items = is_array($content[$key] ?? null) ? $content[$key] : array_map(fn ($name) => [$nameKey => $name], $defaults);
        $paths = [];
        $used = [];
        $index = 0;
        foreach ($items as $item) {
            if (! is_array($item) || ($item['visible'] ?? 'yes') === 'no') {
                continue;
            }
            $index++;
            $name = str_replace('&', ' and ', mb_strtolower((string) ($item[$nameKey] ?? '')));
            $slug = trim(preg_replace('/[^\p{L}\p{M}\p{N}]+/u', '-', $name), '-') ?: "item-$index";
            $used[$slug] = ($used[$slug] ?? 0) + 1;
            $paths[] = $base.'/'.rawurlencode($used[$slug] > 1 ? "$slug-{$used[$slug]}" : $slug);
        }

        return $paths;
    }
}
