-- SQL script to update the accidents table with new fields

-- Add weather and vehicleType columns to the accidents table
ALTER TABLE accidents 
ADD COLUMN weather VARCHAR(50) DEFAULT 'Unknown',
ADD COLUMN vehicleType VARCHAR(50) DEFAULT 'Unknown';

-- Update existing records with default values
UPDATE accidents SET weather = 'Unknown', vehicleType = 'Unknown' WHERE weather IS NULL OR vehicleType IS NULL;
