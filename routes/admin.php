<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\ClassesController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ExportImportController;
use App\Http\Controllers\Admin\FeeCollectionController;
use App\Http\Controllers\Admin\FeeMasterController;
use App\Http\Controllers\Admin\Master\AreaController;
use App\Http\Controllers\Admin\Master\CityController;
use App\Http\Controllers\Admin\Master\CountryController;
use App\Http\Controllers\Admin\Master\PincodeController;
use App\Http\Controllers\Admin\Master\StateController;
use App\Http\Controllers\Admin\MataDataController;
use App\Http\Controllers\Admin\StudentController;
use App\Http\Middleware\AdminAuth;
use Illuminate\Support\Facades\Route;


Route::get('/',function(){
    return 123;
});

Route::group(['prefix' => 'admin', 'as' => 'admin.'], function () {
    Route::match(['GET', 'POST'], '/login', [AuthController::class, 'authenticate'])->withoutMiddleware(AdminAuth::class)->name('login');
    Route::get('/', [DashboardController::class, 'dashboard'])->name('dashboard');
    Route::match(['GET', 'PUT'], '/profile', [AuthController::class, 'profile'])->name('profile');
    Route::get('/logout', [AuthController::class, 'logout'])->name('logout');
    Route::resource('metadata', MataDataController::class);

    Route::resource('countries', CountryController::class);
    Route::resource('states', StateController::class);
    Route::resource('area', AreaController::class);
    Route::resource('city', CityController::class);
    Route::resource('fee', FeeMasterController::class);

    Route::post('fee-duplicate/{id}', [FeeMasterController::class, 'duplicateFee'])->name('duplicateFee');

    Route::post('city-status-update', [CityController::class, 'cityStatus'])->name('cityStatus');
    Route::post('pincode-status-update', [PincodeController::class, 'pincodeStatus'])->name('pincodeStatus');
    Route::post('area-status-update', [AreaController::class, 'areaStatus'])->name('areaStatus');

    Route::resource('pincode', PincodeController::class);
    Route::resource('student', StudentController::class);  //student / post : student / Put : student //delete 
    Route::resource('classes', ClassesController::class);


    Route::get('student-information', [ExportImportController::class,'studentFilters'])->name('studentFilters');
    Route::post('student-bulk-import', [ExportImportController::class,'updateBulkStudent'])->name('updateBulkStudent');
    Route::get('student-class-wise', [ExportImportController::class,'studentClassWise'])->name('studentClassWise');
    Route::get('student-export-class-wise', [ExportImportController::class,'exportStudentClassWise'])->name('exportStudentClassWise');

    Route::post('student-status/{id}', [StudentController::class,'studentStatus'])->name('studentStatus');
    Route::get('student-fee-collect/{id}', [StudentController::class,'studentFeeCollet'])->name('studentFeeCollet');
    Route::put('student-fee-payment/{id}/{feeId}', [StudentController::class,'studentPayment'])->name('studentPayment');
    Route::get('student-fee-delete/{id}', [StudentController::class,'studentPaymentDelete'])->name('studentPaymentDelete');
    Route::get('student-fee-invoice/{id}', [StudentController::class,'studentPaymentInvoice'])->name('studentPaymentInvoice');
    Route::get('student-class-wise/{class}', [StudentController::class,'studentClass'])->name('student.class');

    Route::get('fee-collect', [FeeCollectionController::class,'feeCollect'])->name('feeCollect');
    Route::get('student-prints', [StudentController::class,'studentPrint'])->name('studentPrint');



});
