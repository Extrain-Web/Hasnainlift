<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Hasnain Lift — Premium Elevator Solutions in Bangladesh</title>
        <meta name="description" content="Hasnain Lift — safe, smart and energy-efficient lifts for residential, commercial and industrial buildings in Bangladesh." />
        <meta name="theme-color" content="#020617" />
        <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
            href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&family=Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600&display=swap"
            rel="stylesheet"
        />
        <meta name="csrf-token" content="{{ csrf_token() }}" />
        <script>window.__CONTENT__ = {{ \Illuminate\Support\Js::from($content) }};</script>
        @viteReactRefresh
        @vite('resources/js/main.jsx')
    </head>
    <body>
        <div id="root"></div>
    </body>
</html>
