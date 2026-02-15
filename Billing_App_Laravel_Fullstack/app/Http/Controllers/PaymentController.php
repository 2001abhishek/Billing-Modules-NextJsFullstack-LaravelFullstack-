<?php

namespace App\Http\Controllers;

use App\Models\Bill;
use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller
{

    public function index(Bill $bill)
    {
        return response()->json($bill->payments);
    }

 
    public function store(Request $request, Bill $bill)
    {
        $dueAmount = $bill->due_amount;

        // If bill is already fully paid
        if ($dueAmount <= 0) {
            return response()->json([
                'message' => 'This bill is already fully paid.',
            ], 422);
        }

        $validated = $request->validate([
            'amount' => 'required|numeric|min:0.01|max:' . $dueAmount,
            'payment_date' => 'required|date',
        ]);

        $payment = $bill->payments()->create($validated);

        // Update payment status automatically
        $bill->updatePaymentStatus();

        return response()->json([
            'payment' => $payment,
            'bill_payment_status' => $bill->payment_status,
            'paid_amount' => $bill->paid_amount,
            'due_amount' => $bill->due_amount,
        ], 201);
    }
}
