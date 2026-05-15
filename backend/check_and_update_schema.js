// Script to check and update the database schema
const mysql = require('mysql2');

// Create connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Moinu123',
  database: 'crashstats'
});

// Connect to database
db.connect(err => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL database');
  
  // Check if weather and vehicleType columns exist
  checkColumns();
});

function checkColumns() {
  const sql = "SHOW COLUMNS FROM accidents LIKE 'weather'";
  
  db.query(sql, (err, weatherResults) => {
    if (err) {
      console.error('Error checking weather column:', err);
      process.exit(1);
    }
    
    const weatherExists = weatherResults.length > 0;
    console.log('Weather column exists:', weatherExists);
    
    db.query("SHOW COLUMNS FROM accidents LIKE 'vehicleType'", (err, vehicleResults) => {
      if (err) {
        console.error('Error checking vehicleType column:', err);
        process.exit(1);
      }
      
      const vehicleTypeExists = vehicleResults.length > 0;
      console.log('VehicleType column exists:', vehicleTypeExists);
      
      if (!weatherExists || !vehicleTypeExists) {
        console.log('Need to update schema...');
        updateSchema(weatherExists, vehicleTypeExists);
      } else {
        console.log('Schema is up to date!');
        process.exit(0);
      }
    });
  });
}

function updateSchema(weatherExists, vehicleTypeExists) {
  let alterSql = 'ALTER TABLE accidents';
  let alterParts = [];
  
  if (!weatherExists) {
    alterParts.push("ADD COLUMN weather VARCHAR(50) DEFAULT 'Unknown'");
  }
  
  if (!vehicleTypeExists) {
    alterParts.push("ADD COLUMN vehicleType VARCHAR(50) DEFAULT 'Unknown'");
  }
  
  alterSql += ' ' + alterParts.join(', ');
  
  console.log('Running SQL:', alterSql);
  
  db.query(alterSql, (err, result) => {
    if (err) {
      console.error('Error updating schema:', err);
      process.exit(1);
    }
    
    console.log('Schema updated successfully!');
    console.log('Result:', result);
    
    // Update existing records
    const updateSql = "UPDATE accidents SET weather = 'Unknown', vehicleType = 'Unknown' WHERE weather IS NULL OR vehicleType IS NULL";
    
    db.query(updateSql, (err, updateResult) => {
      if (err) {
        console.error('Error updating existing records:', err);
        process.exit(1);
      }
      
      console.log('Existing records updated:', updateResult);
      console.log('Schema update complete!');
      process.exit(0);
    });
  });
}
