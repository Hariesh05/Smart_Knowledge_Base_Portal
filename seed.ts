import pool from './backend/config/db';
import bcrypt from 'bcryptjs';

async function seed() {
  try {
    console.log('Seeding database...');

    // Hash passwords
    const adminPassword = await bcrypt.hash('password123', 10);
    const userPassword = await bcrypt.hash('password123', 10);

    // Seed Users
    await pool.query('DELETE FROM users');
    await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?), (?, ?, ?, ?)',
      [
        'Admin User', 'admin@example.com', adminPassword, 'admin',
        'Standard User', 'user@example.com', userPassword, 'user'
      ]
    );
    console.log('Users seeded.');

    // Seed Categories
    await pool.query('DELETE FROM categories');
    const [catResult]: any = await pool.query(
      'INSERT INTO categories (category_name) VALUES (?), (?), (?)',
      ['General', 'Technical', 'HR']
    );
    const firstCatId = catResult.insertId;
    console.log('Categories seeded.');

    // Seed Articles
    await pool.query('DELETE FROM articles');
    const [userRows]: any = await pool.query("SELECT id FROM users WHERE role = 'admin'");
    const adminId = userRows[0].id;

    await pool.query(
      'INSERT INTO articles (title, content, category_id, user_id) VALUES (?, ?, ?, ?)',
      [
        'Welcome to the Knowledge Base',
        'This is a sample article to help you get started with our platform.',
        firstCatId,
        adminId
      ]
    );
    console.log('Articles seeded.');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
