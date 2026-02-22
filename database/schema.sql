-- ============================================
-- HEALTHCARE MANAGEMENT SYSTEM DATABASE
-- Complete SQL Script for MySQL Workbench
-- ============================================

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS healthcare_db;
USE healthcare_db;

-- ============================================
-- 1. USERS TABLE (Common for all roles)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'doctor', 'patient') NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- 2. PATIENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS patients (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT UNIQUE,
    date_of_birth DATE,
    gender ENUM('male', 'female', 'other'),
    blood_group VARCHAR(5),
    address TEXT,
    emergency_contact VARCHAR(20),
    insurance_provider VARCHAR(100),
    insurance_id VARCHAR(50),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 3. DOCTORS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS doctors (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT UNIQUE,
    specialization VARCHAR(100),
    qualification TEXT,
    experience_years INT,
    license_number VARCHAR(50) UNIQUE,
    consultation_fee DECIMAL(10,2) DEFAULT 0.00,
    available_from TIME DEFAULT '09:00:00',
    available_to TIME DEFAULT '17:00:00',
    is_available BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 4. APPOINTMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS appointments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT,
    doctor_id INT,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
    symptoms TEXT,
    diagnosis TEXT,
    prescription TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

-- ============================================
-- 5. MEDICAL RECORDS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS medical_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT,
    doctor_id INT,
    record_date DATE NOT NULL,
    record_type VARCHAR(50),
    title VARCHAR(200),
    description TEXT,
    file_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

-- ============================================
-- 6. PRESCRIPTIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS prescriptions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    appointment_id INT,
    patient_id INT,
    doctor_id INT,
    prescription_date DATE NOT NULL,
    medication_name VARCHAR(100),
    dosage VARCHAR(50),
    frequency VARCHAR(50),
    duration VARCHAR(50),
    instructions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (appointment_id) REFERENCES appointments(id),
    FOREIGN KEY (patient_id) REFERENCES patients(id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

-- ============================================
-- CREATE INDEXES FOR BETTER PERFORMANCE
-- ============================================

-- Users table indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_created ON users(created_at);

-- Appointments table indexes
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_patient ON appointments(patient_id);
CREATE INDEX idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX idx_appointments_doctor_date ON appointments(doctor_id, appointment_date);

-- Patients table indexes
CREATE INDEX idx_patients_user ON patients(user_id);

-- Doctors table indexes
CREATE INDEX idx_doctors_user ON doctors(user_id);
CREATE INDEX idx_doctors_specialization ON doctors(specialization);
CREATE INDEX idx_doctors_available ON doctors(is_available);

-- Medical records indexes
CREATE INDEX idx_medical_records_patient ON medical_records(patient_id);
CREATE INDEX idx_medical_records_date ON medical_records(record_date);

-- ============================================
-- INSERT SAMPLE DATA
-- ============================================

-- Insert admin user (password: admin123)
INSERT INTO users (email, password, role, full_name, phone) VALUES
('admin@hospital.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.c5CJ7J8W6pQZR7JY6V2J9D6YzW2', 'admin', 'System Administrator', '+1 234 567 8900');

-- Insert doctors (password: doctor123)
INSERT INTO users (email, password, role, full_name, phone) VALUES
('dr.smith@hospital.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.c5CJ7J8W6pQZR7JY6V2J9D6YzW2', 'doctor', 'Dr. John Smith', '+1 234 567 8901'),
('dr.johnson@hospital.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.c5CJ7J8W6pQZR7JY6V2J9D6YzW2', 'doctor', 'Dr. Sarah Johnson', '+1 234 567 8902'),
('dr.wilson@hospital.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.c5CJ7J8W6pQZR7JY6V2J9D6YzW2', 'doctor', 'Dr. Emily Wilson', '+1 234 567 8903');

-- Insert patients (password: patient123)
INSERT INTO users (email, password, role, full_name, phone) VALUES
('patient1@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.c5CJ7J8W6pQZR7JY6V2J9D6YzW2', 'patient', 'Alice Johnson', '+1 555 123 4567'),
('patient2@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.c5CJ7J8W6pQZR7JY6V2J9D6YzW2', 'patient', 'Bob Williams', '+1 555 123 4568'),
('patient3@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.c5CJ7J8W6pQZR7JY6V2J9D6YzW2', 'patient', 'Charlie Brown', '+1 555 123 4569'),
('patient4@email.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.c5CJ7J8W6pQZR7JY6V2J9D6YzW2', 'patient', 'Diana Miller', '+1 555 123 4570');

-- ============================================
-- UPDATE DOCTORS TABLE WITH SPECIALIZATIONS
-- ============================================
INSERT INTO doctors (user_id, specialization, qualification, experience_years, license_number, consultation_fee) VALUES
((SELECT id FROM users WHERE email = 'dr.smith@hospital.com'), 'Cardiology', 'MD in Cardiology, Board Certified', 15, 'LIC-001', 200.00),
((SELECT id FROM users WHERE email = 'dr.johnson@hospital.com'), 'Neurology', 'MD in Neurology, PhD in Neuroscience', 12, 'LIC-002', 180.00),
((SELECT id FROM users WHERE email = 'dr.wilson@hospital.com'), 'Dermatology', 'MD in Dermatology, Cosmetic Specialist', 8, 'LIC-003', 150.00);

-- ============================================
-- UPDATE PATIENTS TABLE WITH DETAILS
-- ============================================
INSERT INTO patients (user_id, date_of_birth, gender, blood_group, address, emergency_contact, insurance_provider, insurance_id) VALUES
((SELECT id FROM users WHERE email = 'patient1@email.com'), '1990-05-15', 'female', 'O+', '123 Main St, New York, NY', '+1 555 987 6543', 'HealthCare Plus', 'HCP-001'),
((SELECT id FROM users WHERE email = 'patient2@email.com'), '1985-08-22', 'male', 'A+', '456 Oak Ave, Los Angeles, CA', '+1 555 987 6544', 'MediCare', 'MC-002'),
((SELECT id FROM users WHERE email = 'patient3@email.com'), '1978-12-30', 'male', 'B+', '789 Pine Rd, Chicago, IL', '+1 555 987 6545', 'Blue Cross', 'BC-003'),
((SELECT id FROM users WHERE email = 'patient4@email.com'), '1995-03-10', 'female', 'AB+', '101 Maple Dr, Houston, TX', '+1 555 987 6546', 'Aetna', 'AE-004');

-- ============================================
-- INSERT SAMPLE APPOINTMENTS
-- ============================================
INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, symptoms) VALUES
((SELECT id FROM patients WHERE user_id = (SELECT id FROM users WHERE email = 'patient1@email.com')),
 (SELECT id FROM doctors WHERE user_id = (SELECT id FROM users WHERE email = 'dr.smith@hospital.com')),
 '2024-01-15', '10:00:00', 'confirmed', 'Chest pain and shortness of breath'),

((SELECT id FROM patients WHERE user_id = (SELECT id FROM users WHERE email = 'patient2@email.com')),
 (SELECT id FROM doctors WHERE user_id = (SELECT id FROM users WHERE email = 'dr.johnson@hospital.com')),
 '2024-01-16', '14:30:00', 'confirmed', 'Migraine and headaches'),

((SELECT id FROM patients WHERE user_id = (SELECT id FROM users WHERE email = 'patient3@email.com')),
 (SELECT id FROM doctors WHERE user_id = (SELECT id FROM users WHERE email = 'dr.wilson@hospital.com')),
 '2024-01-17', '11:00:00', 'pending', 'Skin rash and irritation'),

((SELECT id FROM patients WHERE user_id = (SELECT id FROM users WHERE email = 'patient4@email.com')),
 (SELECT id FROM doctors WHERE user_id = (SELECT id FROM users WHERE email = 'dr.smith@hospital.com')),
 '2024-01-18', '09:30:00', 'completed', 'High blood pressure checkup');

-- ============================================
-- INSERT SAMPLE MEDICAL RECORDS
-- ============================================
INSERT INTO medical_records (patient_id, doctor_id, record_date, record_type, title, description) VALUES
(1, 1, '2023-12-15', 'lab_report', 'Complete Blood Count', 'Routine blood test - All parameters within normal range'),
(2, 2, '2023-12-20', 'consultation', 'Neurology Consultation', 'Initial consultation for chronic headaches'),
(1, 1, '2023-11-30', 'xray', 'Chest X-Ray', 'No abnormalities detected in lungs and heart'),
(3, 3, '2024-01-05', 'prescription', 'Skin Medication', 'Prescribed topical cream for dermatitis');

-- ============================================
-- INSERT SAMPLE PRESCRIPTIONS
-- ============================================
INSERT INTO prescriptions (appointment_id, patient_id, doctor_id, prescription_date, medication_name, dosage, frequency, duration, instructions) VALUES
(1, 1, 1, '2024-01-15', 'Aspirin', '81 mg', 'Once daily', '30 days', 'Take with food in the morning'),
(2, 2, 2, '2024-01-16', 'Sumatriptan', '50 mg', 'As needed for migraine', '30 days', 'Take at onset of migraine symptoms'),
(4, 4, 1, '2024-01-18', 'Lisinopril', '10 mg', 'Once daily', '90 days', 'Take in the morning, monitor blood pressure weekly');

-- ============================================
-- CREATE VIEWS FOR COMMON QUERIES
-- ============================================

-- View for patient appointments with doctor details
CREATE VIEW patient_appointments_view AS
SELECT 
    a.id as appointment_id,
    a.appointment_date,
    a.appointment_time,
    a.status,
    a.symptoms,
    p.id as patient_id,
    u_p.full_name as patient_name,
    d.id as doctor_id,
    u_d.full_name as doctor_name,
    d.specialization
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN users u_p ON p.user_id = u_p.id
JOIN doctors d ON a.doctor_id = d.id
JOIN users u_d ON d.user_id = u_d.id
ORDER BY a.appointment_date DESC, a.appointment_time DESC;

-- View for doctor's schedule
CREATE VIEW doctor_schedule_view AS
SELECT 
    d.id as doctor_id,
    u_d.full_name as doctor_name,
    d.specialization,
    a.appointment_date,
    a.appointment_time,
    a.status,
    u_p.full_name as patient_name,
    p.date_of_birth as patient_dob,
    a.symptoms
FROM doctors d
JOIN users u_d ON d.user_id = u_d.id
LEFT JOIN appointments a ON d.id = a.doctor_id
LEFT JOIN patients p ON a.patient_id = p.id
LEFT JOIN users u_p ON p.user_id = u_p.id
WHERE a.appointment_date >= CURDATE()
ORDER BY d.id, a.appointment_date, a.appointment_time;

-- View for admin dashboard statistics
CREATE VIEW admin_dashboard_stats AS
SELECT 
    (SELECT COUNT(*) FROM users WHERE role = 'patient') as total_patients,
    (SELECT COUNT(*) FROM users WHERE role = 'doctor') as total_doctors,
    (SELECT COUNT(*) FROM appointments WHERE DATE(created_at) = CURDATE()) as today_appointments,
    (SELECT COUNT(*) FROM appointments WHERE status = 'pending') as pending_appointments,
    (SELECT COUNT(*) FROM appointments WHERE status = 'confirmed' AND appointment_date = CURDATE()) as today_confirmed,
    (SELECT SUM(consultation_fee) FROM appointments a 
     JOIN doctors d ON a.doctor_id = d.id 
     WHERE a.status = 'completed' AND DATE(a.appointment_date) = CURDATE()) as today_revenue;

-- ============================================
-- CREATE STORED PROCEDURES
-- ============================================

-- Procedure to book an appointment
DELIMITER //
CREATE PROCEDURE BookAppointment(
    IN p_patient_id INT,
    IN p_doctor_id INT,
    IN p_appointment_date DATE,
    IN p_appointment_time TIME,
    IN p_symptoms TEXT
)
BEGIN
    DECLARE doctor_available INT;
    
    -- Check if doctor is available at that time
    SELECT COUNT(*) INTO doctor_available 
    FROM appointments 
    WHERE doctor_id = p_doctor_id 
    AND appointment_date = p_appointment_date 
    AND appointment_time = p_appointment_time 
    AND status IN ('pending', 'confirmed');
    
    IF doctor_available = 0 THEN
        INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, symptoms)
        VALUES (p_patient_id, p_doctor_id, p_appointment_date, p_appointment_time, p_symptoms);
        
        SELECT LAST_INSERT_ID() as appointment_id, 'Appointment booked successfully' as message;
    ELSE
        SELECT NULL as appointment_id, 'Doctor is not available at this time' as message;
    END IF;
END//
DELIMITER ;

-- Procedure to get patient's medical history
DELIMITER //
CREATE PROCEDURE GetPatientMedicalHistory(IN p_patient_id INT)
BEGIN
    SELECT 
        mr.record_date,
        mr.record_type,
        mr.title,
        mr.description,
        u_d.full_name as doctor_name,
        d.specialization
    FROM medical_records mr
    JOIN doctors d ON mr.doctor_id = d.id
    JOIN users u_d ON d.user_id = u_d.id
    WHERE mr.patient_id = p_patient_id
    ORDER BY mr.record_date DESC;
    
    SELECT 
        p.prescription_date,
        p.medication_name,
        p.dosage,
        p.frequency,
        p.duration,
        p.instructions,
        u_d.full_name as doctor_name
    FROM prescriptions p
    JOIN doctors d ON p.doctor_id = d.id
    JOIN users u_d ON d.user_id = u_d.id
    WHERE p.patient_id = p_patient_id
    ORDER BY p.prescription_date DESC;
END//
DELIMITER ;

-- ============================================
-- CREATE TRIGGERS
-- ============================================

-- Trigger to update appointment status when completed
DELIMITER //
CREATE TRIGGER after_appointment_complete
BEFORE UPDATE ON appointments
FOR EACH ROW
BEGIN
    IF NEW.status = 'completed' AND OLD.status != 'completed' THEN
        SET NEW.updated_at = CURRENT_TIMESTAMP;
        -- You could add logging or notifications here
    END IF;
END//
DELIMITER ;

-- Trigger to prevent double booking
DELIMITER //
CREATE TRIGGER prevent_double_booking
BEFORE INSERT ON appointments
FOR EACH ROW
BEGIN
    DECLARE existing_count INT;
    
    SELECT COUNT(*) INTO existing_count
    FROM appointments
    WHERE doctor_id = NEW.doctor_id
    AND appointment_date = NEW.appointment_date
    AND appointment_time = NEW.appointment_time
    AND status IN ('pending', 'confirmed');
    
    IF existing_count > 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Doctor already has an appointment at this time';
    END IF;
END//
DELIMITER ;

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- Verify all tables were created
SHOW TABLES;

-- Check users count
SELECT role, COUNT(*) as count FROM users GROUP BY role;

-- Check sample appointments
SELECT 
    a.id,
    a.appointment_date,
    a.appointment_time,
    a.status,
    u_p.full_name as patient_name,
    u_d.full_name as doctor_name,
    d.specialization
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN users u_p ON p.user_id = u_p.id
JOIN doctors d ON a.doctor_id = d.id
JOIN users u_d ON d.user_id = u_d.id
ORDER BY a.appointment_date;

-- Test the views
SELECT * FROM patient_appointments_view LIMIT 5;
SELECT * FROM doctor_schedule_view WHERE doctor_name = 'Dr. John Smith';
SELECT * FROM admin_dashboard_stats;

-- ============================================
-- DEMO CREDENTIALS FOR TESTING
-- ============================================

/*
DEMO LOGIN CREDENTIALS:
========================
ADMIN:
Email: admin@hospital.com
Password: admin123

DOCTORS:
Email: dr.smith@hospital.com / dr.johnson@hospital.com / dr.wilson@hospital.com
Password: doctor123

PATIENTS:
Email: patient1@email.com / patient2@email.com / patient3@email.com / patient4@email.com
Password: patient123

Note: All passwords are hashed with bcrypt. The hash above is for "password123"
For demo purposes, you can use these credentials.
In production, use proper password hashing.
*/

-- ============================================
-- CLEANUP SCRIPT (If needed)
-- ============================================
/*
-- Drop all tables (in reverse order of creation)
DROP TABLE IF EXISTS prescriptions;
DROP TABLE IF EXISTS medical_records;
DROP TABLE IF EXISTS appointments;
DROP TABLE IF EXISTS doctors;
DROP TABLE IF EXISTS patients;
DROP TABLE IF EXISTS users;

-- Drop views
DROP VIEW IF EXISTS patient_appointments_view;
DROP VIEW IF EXISTS doctor_schedule_view;
DROP VIEW IF EXISTS admin_dashboard_stats;

-- Drop procedures
DROP PROCEDURE IF EXISTS BookAppointment;
DROP PROCEDURE IF EXISTS GetPatientMedicalHistory;

-- Drop triggers
DROP TRIGGER IF EXISTS after_appointment_complete;
DROP TRIGGER IF EXISTS prevent_double_booking;

-- Drop database
DROP DATABASE IF EXISTS healthcare_db;
*/
