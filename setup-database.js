const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

// Load environment variables from backend/.env if it exists
const envPath = path.join(__dirname, 'backend', '.env');
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf8');
  envConfig.split('\n').forEach(line => {
    const match = line.match(/^\s*([\w.\-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      const key = match[1];
      let value = match[2] || '';
      if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
      if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
      process.env[key] = value.trim();
    }
  });
}

const dbName = process.env.DB_NAME || 'vt';

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'gunmaxx',
  multipleStatements: true
};

// Create database connection
const connection = mysql.createConnection(dbConfig);

// Read SQL files
const createTablesSQL = fs.readFileSync(path.join(__dirname, 'database', 'create_tables.sql'), 'utf8');
const seedDataSQL = fs.readFileSync(path.join(__dirname, 'database', 'seed_data.sql'), 'utf8');

console.log('🚀 Setting up Vahan Bazar Database...\n');

// Connect to MySQL
connection.connect((err) => {
  if (err) {
    console.error('❌ Error connecting to MySQL:', err.message);
    process.exit(1);
  }
  console.log('✅ Connected to MySQL server');

  // Create database
  connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`, (err) => {
    if (err) {
      console.error('❌ Error creating database:', err.message);
      process.exit(1);
    }
    console.log(`✅ Database "${dbName}" created/verified`);

    // Use the database
    connection.query(`USE ${dbName}`, (err) => {
      if (err) {
        console.error('❌ Error selecting database:', err.message);
        process.exit(1);
      }
      console.log(`✅ Using database "${dbName}"`);

      // Create tables
      connection.query(createTablesSQL, (err) => {
        if (err) {
          console.error('❌ Error creating tables:', err.message);
          process.exit(1);
        }
        console.log('✅ Tables created successfully');

        // Insert sample data
        connection.query(seedDataSQL, (err) => {
          if (err) {
            console.error('❌ Error inserting sample data:', err.message);
            process.exit(1);
          }
          console.log('✅ Sample data inserted successfully');

          console.log('\n🎉 Database setup completed successfully!');
          console.log('\n📊 Database Summary:');
          console.log(`   - Database: ${dbName}`);
          console.log('   - Tables: users, bikes, used_bikes, showrooms, upcoming_launches, user_favorites, reviews, test_ride_bookings, price_alerts');
          console.log('   - Sample data: 10 bikes, 5 used bikes, 5 showrooms, 5 upcoming launches');
          console.log('\n🔑 Demo Credentials:');
          console.log('   - Admin: admin@demo.com / password');
          console.log('   - User: user@demo.com / password');
          console.log('\n🚀 You can now start the backend server!');

          connection.end();
        });
      });
    });
  });
});

// Handle connection errors
connection.on('error', (err) => {
  console.error('❌ Database connection error:', err.message);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.log('Connection lost. Please restart the setup.');
  }
});
