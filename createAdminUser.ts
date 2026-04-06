import pool from './backend/config/db.ts';
import bcrypt from 'bcryptjs';

async function createAdminIfNotExists() {
  const email = 'hariesh.al23@bitsathy.ac.in';
  const name = 'Hariesh Admin';
  const password = 'admin@123'; // You can change this password as needed
  const role = 'admin';

  // Check if user exists
  const [users]: any = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  if (users.length > 0) {
    console.log('Admin user already exists.');
    return;
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Insert admin user
  await pool.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, hashedPassword, role]
  );
  console.log('Admin user created:', email);
}

createAdminIfNotExists().then(() => process.exit(0));
