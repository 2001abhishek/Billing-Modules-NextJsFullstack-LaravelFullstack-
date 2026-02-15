<?php

namespace App\Http\Controllers;

use App\Models\Bill;
use App\Models\BillItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BillController extends Controller
{
    public function index()
    {
        $bills = Bill::with('customer', 'payments')->get()->map(function ($bill) {
            return [
                'id' => $bill->id,
                'bill_number' => $bill->bill_number,
                'customer_name' => $bill->customer->name,
                'bill_date' => $bill->bill_date,
                'net_amount' => $bill->net_amount,
                'paid_amount' => $bill->paid_amount,
                'due_amount' => $bill->due_amount,
                'payment_status' => $bill->payment_status,
            ];
        });

        return response()->json($bills);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'bill_date' => 'required|date',
            'discount' => 'nullable|numeric|min:0',
            'payment_option' => 'nullable|in:unpaid,paid,custom',
            'payment_amount' => 'nullable|numeric|min:0.01',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        $bill = DB::transaction(function () use ($validated) {
            // Calculate subtotal from items
            $subtotal = 0;
            $itemsData = [];

            foreach ($validated['items'] as $item) {
                $product = Product::findOrFail($item['product_id']);
                $rate = $product->price;
                $itemTotal = $item['quantity'] * $rate;
                $subtotal += $itemTotal;

                $itemsData[] = [
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'rate' => $rate,
                    'item_total' => $itemTotal,
                ];
            }

            $discount = $validated['discount'] ?? 0;
            $netAmount = $subtotal - $discount;

            // Create the bill
            $bill = Bill::create([
                'bill_number' => Bill::generateBillNumber(),
                'customer_id' => $validated['customer_id'],
                'bill_date' => $validated['bill_date'],
                'subtotal' => $subtotal,
                'discount' => $discount,
                'net_amount' => $netAmount,
                'payment_status' => 'Unpaid',
            ]);

            // Create bill items
            foreach ($itemsData as $itemData) {
                $bill->items()->create($itemData);
            }

            // Handle initial payment if specified
            $paymentOption = $validated['payment_option'] ?? 'unpaid';

            if ($paymentOption === 'paid') {
                $bill->payments()->create([
                    'amount' => $netAmount,
                    'payment_date' => $validated['bill_date'],
                ]);
                $bill->updatePaymentStatus();
            } elseif ($paymentOption === 'custom' && !empty($validated['payment_amount'])) {
                $paymentAmount = min($validated['payment_amount'], $netAmount);
                $bill->payments()->create([
                    'amount' => $paymentAmount,
                    'payment_date' => $validated['bill_date'],
                ]);
                $bill->updatePaymentStatus();
            }

            return $bill;
        });

        return response()->json($bill->load('items.product', 'customer'), 201);
    }

    /**
     * Display the specified bill with items and payments.
     */
    public function show(Bill $bill)
    {
        $bill->load('items.product', 'customer', 'payments');

        return response()->json([
            'id' => $bill->id,
            'bill_number' => $bill->bill_number,
            'customer' => $bill->customer,
            'bill_date' => $bill->bill_date,
            'subtotal' => $bill->subtotal,
            'discount' => $bill->discount,
            'net_amount' => $bill->net_amount,
            'paid_amount' => $bill->paid_amount,
            'due_amount' => $bill->due_amount,
            'payment_status' => $bill->payment_status,
            'items' => $bill->items,
            'payments' => $bill->payments,
        ]);
    }

    /**
     * Remove the specified bill.
     */
    public function destroy(Bill $bill)
    {
        $bill->delete();

        return response()->noContent();
    }
}
