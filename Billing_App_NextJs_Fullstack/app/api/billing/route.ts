import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import { ResultSetHeader, RowDataPacket } from 'mysql2';

async function ensureTables() {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // Create Bills Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS bills (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_id INT NOT NULL,
        bill_date DATE NOT NULL,
        subtotal DECIMAL(10, 2) NOT NULL,
        discount DECIMAL(10, 2) DEFAULT 0,
        net_amount DECIMAL(10, 2) NOT NULL,
        payment_status VARCHAR(50) DEFAULT 'Unpaid',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (customer_id) REFERENCES customers(id)
      )
    `);

    // Create Bill Items Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS bill_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        bill_id INT NOT NULL,
        product_id INT NOT NULL,
        quantity INT NOT NULL,
        rate DECIMAL(10, 2) NOT NULL,
        total DECIMAL(10, 2) NOT NULL,
        FOREIGN KEY (bill_id) REFERENCES bills(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id)
      )
    `);

    // Create Payments Table (Required for GET query JOIN)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        bill_id INT NOT NULL,
        amount DECIMAL(10, 2) NOT NULL,
        payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (bill_id) REFERENCES bills(id) ON DELETE CASCADE
      )
    `);

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function POST(request: Request) {
  const connection = await pool.getConnection();
  try {
    await ensureTables();
    
    const body = await request.json();
    const { customerId, billDate, items, subtotal, discount, netAmount, paymentStatus } = body;

    if (!customerId || !items || items.length === 0) {
      return NextResponse.json({ success: false, error: 'Invalid bill data' }, { status: 400 });
    }

    await connection.beginTransaction();

    // 1. Insert Bill
    const [billResult] = await connection.query<ResultSetHeader>(
      `INSERT INTO bills (customer_id, bill_date, subtotal, discount, net_amount, payment_status) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [customerId, billDate, subtotal, discount, netAmount, paymentStatus]
    );

    const billId = billResult.insertId;

    // 2. Insert Bill Items
    const itemValues = items.map((item: any) => [
      billId,
      item.productId,
      item.quantity,
      item.rate,
      item.total
    ]);

    await connection.query(
      `INSERT INTO bill_items (bill_id, product_id, quantity, rate, total) VALUES ?`,
      [itemValues]
    );

    await connection.commit();

    return NextResponse.json({ success: true, billId, message: 'Bill created successfully' }, { status: 201 });

  } catch (error: any) {
    await connection.rollback();
    console.error('Billing Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  } finally {
    connection.release();
  }
}

export async function GET() {
  try {
    await ensureTables();
    
    // Fetch bills with customer names and calculated fields
    const query = `
      SELECT 
        b.id, b.bill_date, b.customer_id, b.net_amount, b.payment_status,
        c.name as customer_name,
        COALESCE(SUM(p.amount), 0) as paid_amount
      FROM bills b
      JOIN customers c ON b.customer_id = c.id
      LEFT JOIN payments p ON b.id = p.bill_id
      GROUP BY b.id
      ORDER BY b.created_at DESC
    `;
    
    const [rows] = await pool.query<RowDataPacket[]>(query);
    
    // Calculate due amount for each row
    const bills = rows.map((row: any) => ({
      ...row,
      paid_amount: Number(row.paid_amount),
      due_amount: Number(row.net_amount) - Number(row.paid_amount)
    }));
    
    return NextResponse.json(bills);
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
