<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    
    public function index()
    {
        return Customer::all();
    }

   
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'mobile_number' => 'required|string|unique:customers',
        ]);

        $customer = Customer::create($validated);

        return response()->json($customer, 201);
    }

    public function show(Customer $customer)
    {
        return $customer;
    }

    public function update(Request $request, Customer $customer)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string',
            'mobile_number' => 'sometimes|required|string|unique:customers,mobile_number,' . $customer->id,
        ]);

        $customer->update($validated);

        return $customer;
    }

    public function destroy(Customer $customer)
    {
        $customer->delete();

        return response()->noContent();
    }
}
