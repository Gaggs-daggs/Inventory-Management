-- Create a simple lenders table for staff management
CREATE TABLE IF NOT EXISTS lenders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    department VARCHAR(100) NOT NULL,
    email VARCHAR(200),
    phone VARCHAR(20),
    designation VARCHAR(100),
    employee_id VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert some sample staff data
INSERT INTO lenders (name, department, email, designation, employee_id) VALUES
('Dr. John Smith', 'Computer Science', 'john.smith@college.edu', 'Professor', 'CS001'),
('Prof. Sarah Johnson', 'Information Technology', 'sarah.johnson@college.edu', 'Associate Professor', 'IT001'),
('Mr. Mike Brown', 'Computer Science', 'mike.brown@college.edu', 'Lab Assistant', 'CS002'),
('Dr. Lisa Wilson', 'Data Science', 'lisa.wilson@college.edu', 'Professor', 'DS001')
ON CONFLICT DO NOTHING;