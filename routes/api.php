<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/students', 'App\Http\Controllers\Api\StudentController@index');
Route::post('/students', 'App\Http\Controllers\Api\StudentController@store');
Route::put('/students/{id}', 'App\Http\Controllers\Api\StudentController@update');
Route::delete('/students/{id}', 'App\Http\Controllers\Api\StudentController@destroy');
