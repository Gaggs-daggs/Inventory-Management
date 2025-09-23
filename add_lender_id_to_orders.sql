-- Add lender_id column to orders table
ALTER TABLE orders ADD COLUMN lender_id UUID REFERENCES lenders(id);

-- Add index for better performance
CREATE INDEX idx_orders_lender_id ON orders(lender_id);