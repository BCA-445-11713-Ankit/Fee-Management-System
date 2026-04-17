<?php

use App\Http\Controllers\AssetController;
use App\Models\Classs;
use Illuminate\Support\Facades\Route;

Route::get('/uploads/{folder}/{file?}', [AssetController::class, 'uploads'])->name('uploads');
Route::get('/assets/{folder}/{subfolder}/{file?}', [AssetController::class, 'assets'])->name('assets');
Route::get('/uploads/resize/{folder}/{w}/{h}/{file?}', [AssetController::class, 'assetsResize'])->name('assets-resize');



Route::get('/', function () {
   $classs = Classs::where('type', 'class')
               ->latest()
               ->take(12)
               ->get()
               ->shuffle(); 
   $teachers = Classs::where('type', 'teacher')
               ->latest()
               ->take(12)
               ->get()
               ->shuffle(); 
    return view('frontend.index',compact('classs','teachers'));
})->name('home');

Route::get('/contact', function () {
    return view('frontend.contact');
})->name('contact');

Route::get('/about', function () {
    return view('frontend.about');
})->name('about');
