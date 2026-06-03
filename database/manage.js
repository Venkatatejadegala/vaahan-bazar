const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

// Load environment variables from backend/.env if it exists
const envPath = path.join(__dirname, '..', 'backend', '.env');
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

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'gunmaxx',
  database: process.env.DB_NAME || 'vt',
  multipleStatements: true
};

// Create connection
const connection = mysql.createConnection(dbConfig);

// Connect to database
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL database');
});

// Function to execute SQL file
const executeSQLFile = (filePath) => {
  return new Promise((resolve, reject) => {
    const sql = fs.readFileSync(filePath, 'utf8');
    connection.query(sql, (err, results) => {
      if (err) {
        reject(err);
      } else {
        resolve(results);
      }
    });
  });
};

// Function to clear database
const clearDatabase = async () => {
  try {
    console.log('Clearing database...');
    
    // Read and execute the clear script
    const clearSQL = `
      DELETE FROM review_votes;
      DELETE FROM bike_ratings_summary;
      DELETE FROM admin_activity_log;
      DELETE FROM user_notifications;
      DELETE FROM admin_inquiries;
      DELETE FROM user_bike_listings;
      DELETE FROM price_alerts;
      DELETE FROM test_ride_bookings;
      DELETE FROM reviews;
      DELETE FROM user_favorites;
      DELETE FROM upcoming_launches;
      DELETE FROM showrooms;
      DELETE FROM used_bikes;
      DELETE FROM bike_specifications;
      DELETE FROM bikes;
      DELETE FROM users;
      
      ALTER TABLE users AUTO_INCREMENT = 1;
      ALTER TABLE bikes AUTO_INCREMENT = 1;
      ALTER TABLE used_bikes AUTO_INCREMENT = 1;
      ALTER TABLE showrooms AUTO_INCREMENT = 1;
      ALTER TABLE upcoming_launches AUTO_INCREMENT = 1;
      ALTER TABLE user_favorites AUTO_INCREMENT = 1;
      ALTER TABLE reviews AUTO_INCREMENT = 1;
      ALTER TABLE test_ride_bookings AUTO_INCREMENT = 1;
      ALTER TABLE price_alerts AUTO_INCREMENT = 1;
      ALTER TABLE user_bike_listings AUTO_INCREMENT = 1;
      ALTER TABLE admin_inquiries AUTO_INCREMENT = 1;
      ALTER TABLE user_notifications AUTO_INCREMENT = 1;
      ALTER TABLE admin_activity_log AUTO_INCREMENT = 1;
      ALTER TABLE bike_specifications AUTO_INCREMENT = 1;
      ALTER TABLE review_votes AUTO_INCREMENT = 1;
      ALTER TABLE bike_ratings_summary AUTO_INCREMENT = 1;
    `;
    
    await new Promise((resolve, reject) => {
      connection.query(clearSQL, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
    
    console.log('✅ Database cleared successfully');
  } catch (error) {
    console.error('❌ Error clearing database:', error);
    throw error;
  }
};
// Function to seed database
const seedDatabase = async () => {
  try {
    console.log('Seeding database...');
    
    const seedSQL = fs.readFileSync(path.join(__dirname, 'seed_data.sql'), 'utf8');
    
    await new Promise((resolve, reject) => {
      connection.query(seedSQL, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
    
    console.log('✅ Database seeded successfully');
    console.log('\n📋 Default Login Credentials:');
    console.log('Admin: admin@demo.com / password');
    console.log('User: user@demo.com / password');
    console.log('User: john@example.com / password');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
};

// Function to reset database (clear + seed)
const resetDatabase = async () => {
  try {
    await clearDatabase();
    await seedDatabase();
    console.log('\n🎉 Database reset completed successfully!');
  } catch (error) {
    console.error('❌ Error resetting database:', error);
    throw error;
  }
};

// Function to show database status
const showStatus = async () => {
  try {
    const tables = [
      'users', 'bikes', 'used_bikes', 'showrooms', 'upcoming_launches', 
      'reviews', 'user_favorites', 'test_ride_bookings', 'price_alerts',
      'user_bike_listings', 'admin_inquiries', 'user_notifications', 
      'admin_activity_log', 'bike_specifications', 'review_votes', 
      'bike_ratings_summary'
    ];
    
    console.log('\n📊 Database Status:');
    console.log('==================');
    
    for (const table of tables) {
      const result = await new Promise((resolve, reject) => {
        connection.query(`SELECT COUNT(*) as count FROM ${table}`, (err, results) => {
          if (err) reject(err);
          else resolve(results[0].count);
        });
      });
      console.log(`${table.padEnd(20)}: ${result} records`);
    }
    
  } catch (error) {
    console.error('❌ Error getting database status:', error);
  }
};

// Main function
const main = async () => {
  const command = process.argv[2];
  
  try {
    switch (command) {
      case 'clear':
        await clearDatabase();
        break;
      case 'seed':
        await seedDatabase();
        break;
      case 'reset':
        await resetDatabase();
        break;
      case 'status':
        await showStatus();
        break;
      default:
        console.log('🚀 Vahan Bazar Database Manager');
        console.log('===============================');
        console.log('Usage: node manage.js <command>');
        console.log('');
        console.log('Commands:');
        console.log('  clear   - Clear all data from database');
        console.log('  seed    - Seed database with sample data');
        console.log('  reset   - Clear and seed database');
        console.log('  status  - Show database status');
        console.log('');
        console.log('Examples:');
        console.log('  node manage.js reset   # Reset database with fresh data');
        console.log('  node manage.js status  # Check current database status');
        break;
    }
  } catch (error) {
    console.error('❌ Operation failed:', error.message);
    process.exit(1);
  } finally {
    connection.end();
  }
};

// Run the script
main();
