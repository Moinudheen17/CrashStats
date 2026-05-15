# CrashStats Backend

## Database Schema Update

To update your database schema to support the new weather and vehicleType fields, follow these steps:

### Using the Automated Script (Recommended)

1. Make sure your MySQL server is running
2. Open a command prompt in the backend directory
3. Run the following command:

```
node check_and_update_schema.js
```

This script will:
- Check if the weather and vehicleType columns exist in the accidents table
- Add them if they don't exist
- Update existing records with default values

### Manual Update (Alternative)

If you prefer to update the schema manually, you can run the following SQL commands in your MySQL client:

```sql
ALTER TABLE accidents 
ADD COLUMN weather VARCHAR(50) DEFAULT 'Unknown',
ADD COLUMN vehicleType VARCHAR(50) DEFAULT 'Unknown';

UPDATE accidents SET weather = 'Unknown', vehicleType = 'Unknown' WHERE weather IS NULL OR vehicleType IS NULL;
```

## Troubleshooting

If you encounter issues with the accident report form:

1. Check the browser console for error messages
2. Verify that your MySQL server is running
3. Make sure the backend server is running (`node app.js`)
4. Ensure the database schema has been updated with the new columns

## API Endpoints

- `POST /api/accidents` - Create a new accident report
- `GET /api/accidents` - Get all accident reports
- `POST /api/register` - Register a new user
- `POST /api/login` - Login a user
