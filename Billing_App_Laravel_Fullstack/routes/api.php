<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\BillController;
use App\Http\Controllers\PaymentController;

Route::apiResource('customers', CustomerController::class);
Route::apiResource('products', ProductController::class);
Route::apiResource('bills', BillController::class)->except(['update']);

// Payment routes (nested under bills)
Route::get('bills/{bill}/payments', [PaymentController::class, 'index']);
Route::post('bills/{bill}/payments', [PaymentController::class, 'store']);
