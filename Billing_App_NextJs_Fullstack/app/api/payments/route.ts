import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

async function ensurePaymentTable() {
  const connection = await pool.getConnection();
  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        bill_id INT NOT NULL,
        amount DECIMAL(10, 2) NOT NULL,
        payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (bill_id) REFERENCES bills(id) ON DELETE CASCADE
      )
    `);
  } finally {
    connection.release();
  }
}

export async function POST(request: Request) {
  const connection = await pool.getConnection();
  try {
    await ensurePaymentTable();
    
    const body = await request.json();
    const { billId, amount } = body;
    
    if (!billId || !amount || amount <= 0) {
      return NextResponse.json({ success: false, error: 'Invalid payment data' }, { status: 400 });
    }

    await connection.beginTransaction();

    // 1. Get Bill Details (Net Amount and current Paid Amount)
    const [billRows] = await connection.query<RowDataPacket[]>(
      `SELECT b.net_amount, b.payment_status, 
        COALESCE(SUM(p.amount), 0) as total_paid
       FROM bills b
       LEFT JOIN payments p ON b.id = p.bill_id
       WHERE b.id = ?
       GROUP BY b.id`,
      [billId]
    );

    if (billRows.length === 0) {
      throw new Error('Bill not found');
    }

    const bill = billRows[0];
    const dueAmount = Number(bill.net_amount) - Number(bill.total_paid);

    // 2. Validate Payment Amount
    if (Number(amount) > dueAmount) {
      return NextResponse.json({ 
        success: false, 
        error: `Payment amount (${amount}) cannot exceed due amount (${dueAmount})` 
      }, { status: 400 });
    }

    // 3. Insert Payment
    await connection.query(
      `INSERT INTO payments (bill_id, amount) VALUES (?, ?)`,
      [billId, amount]
    );

    // 4. Update Bill Status
    const newTotalPaid = Number(bill.total_paid) + Number(amount);
    let newStatus = 'Unpaid';
    
    // Use a small epsilon for float comparison safety, though DECIMAL handles this well usually
    if (newTotalPaid >= Number(bill.net_amount)) {
      newStatus = 'Paid';
    } else if (newTotalPaid > 0) {
      newStatus = 'Partial Paid';
    }

    await connection.query(
      `UPDATE bills SET payment_status = ? WHERE id = ?`,
      [newStatus, billId]
    );

    await connection.commit();

    return NextResponse.json({ success: true, message: 'Payment added successfully' }, { status: 201 });

  } catch (error: any) {
    await connection.rollback();
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  } finally {
    connection.release();
  }
}
