<?php

namespace Database\Seeders;

use App\Models\Bill;
use App\Models\Customer;
use App\Models\Payment;
use App\Models\Product;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Customers
        $abhishek = Customer::create([
            'name' => 'Abhishek Ray',
            'mobile_number' => '7852945081',
        ]);

        $abhilash = Customer::create([
            'name' => 'Abhilash Ray',
            'mobile_number' => '7381147849',
        ]);

        // 2. Products
        $cpu     = Product::create(['name' => 'CPU- Ryzen5000',   'price' => 15000.00]);
        $ram     = Product::create(['name' => 'RAM-8GB',          'price' => 2000.00]);
        $gpu     = Product::create(['name' => 'GPU-8GB',          'price' => 20000.00]);
        $monitor = Product::create(['name' => 'MONITOR-1080p',    'price' => 8000.00]);

        // 3. Bill #1 — Abhishek buys CPU + RAM + GPU (Paid)
        $bill1 = Bill::create([
            'bill_number'    => Bill::generateBillNumber(),
            'customer_id'    => $abhishek->id,
            'bill_date'      => '2026-02-14',
            'subtotal'       => 37000.00,   // 15000 + 2000 + 20000
            'discount'       => 2000.00,
            'net_amount'     => 35000.00,
            'payment_status' => 'Paid',
        ]);

        $bill1->items()->createMany([
            ['product_id' => $cpu->id,  'quantity' => 1, 'rate' => 15000.00, 'item_total' => 15000.00],
            ['product_id' => $ram->id,  'quantity' => 1, 'rate' => 2000.00,  'item_total' => 2000.00],
            ['product_id' => $gpu->id,  'quantity' => 1, 'rate' => 20000.00, 'item_total' => 20000.00],
        ]);

        $bill1->payments()->create([
            'amount'       => 35000.00,
            'payment_date' => '2026-02-14',
        ]);

        // 4. Bill #2 — Abhilash buys all 4 items (Partial Paid)
        $bill2 = Bill::create([
            'bill_number'    => Bill::generateBillNumber(),
            'customer_id'    => $abhilash->id,
            'bill_date'      => '2026-02-14',
            'subtotal'       => 45000.00,   // 15000 + 2000 + 20000 + 8000
            'discount'       => 0,
            'net_amount'     => 45000.00,
            'payment_status' => 'Partial Paid',
        ]);

        $bill2->items()->createMany([
            ['product_id' => $cpu->id,     'quantity' => 1, 'rate' => 15000.00, 'item_total' => 15000.00],
            ['product_id' => $ram->id,     'quantity' => 1, 'rate' => 2000.00,  'item_total' => 2000.00],
            ['product_id' => $gpu->id,     'quantity' => 1, 'rate' => 20000.00, 'item_total' => 20000.00],
            ['product_id' => $monitor->id, 'quantity' => 1, 'rate' => 8000.00,  'item_total' => 8000.00],
        ]);

        $bill2->payments()->create([
            'amount'       => 20000.00,
            'payment_date' => '2026-02-14',
        ]);

        // 5. Bill #3 — Abhishek buys Monitor (Unpaid)
        $bill3 = Bill::create([
            'bill_number'    => Bill::generateBillNumber(),
            'customer_id'    => $abhishek->id,
            'bill_date'      => '2026-02-14',
            'subtotal'       => 8000.00,
            'discount'       => 0,
            'net_amount'     => 8000.00,
            'payment_status' => 'Unpaid',
        ]);

        $bill3->items()->create([
            'product_id' => $monitor->id,
            'quantity'    => 1,
            'rate'        => 8000.00,
            'item_total'  => 8000.00,
        ]);
    }
}
