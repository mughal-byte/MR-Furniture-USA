<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title id="meta_title">Mr.Furniture Shop</title>
    <meta name="keywords" id="meta_keywords" content="Mr.Furniture Shop">
    <meta name="desription" id="meta_description" content="Mr.Furniture Shop">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,600&display=swap" rel="stylesheet" />
    @vite('resources/css/app.css')
    @include('vueJs/head')

</head>

<body class="scroll">
    <div id="app" class="scroll">


    </div>

    @vite('resources/js/app.js')
    @include('vueJs/script')
</body>


</html>
