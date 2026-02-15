<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bill extends Model
{
    use HasFactory;

    protected $fillable = [
        'bill_number',
        'customer_id',
        'bill_date',
        'subtotal',
        'discount',
        'net_amount',
        'payment_status',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function items()
    {
        return $this->hasMany(BillItem::class);
    }

    public function payments()
    {
        return $this->hasMany(Payment::class);
    }

    /**
     * Get total paid amount for this bill.
     */
    public function getPaidAmountAttribute()
    {
        return $this->payments()->sum('amount');
    }

    /**
     * Get due amount for this bill.
     */
    public function getDueAmountAttribute()
    {
        return $this->net_amount - $this->paid_amount;
    }

    /**
     * Auto-generate bill number.
     */
    public static function generateBillNumber()
    {
        $latest = static::latest('id')->first();
        $nextId = $latest ? $latest->id + 1 : 1;

        return 'BILL-' . str_pad($nextId, 5, '0', STR_PAD_LEFT);
    }

    /**
     * Update payment status based on payments made.
     */
    public function updatePaymentStatus()
    {
        $paidAmount = $this->paid_amount;

        if ($paidAmount >= $this->net_amount) {
            $this->payment_status = 'Paid';
        } elseif ($paidAmount > 0) {
            $this->payment_status = 'Partial Paid';
        } else {
            $this->payment_status = 'Unpaid';
        }

        $this->save();
    }
}
