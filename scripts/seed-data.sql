-- Insert sample data for the tailor shop management system

-- Insert measurement templates
INSERT INTO measurement_templates (name, name_arabic, unit) VALUES
('Chest', 'الصدر', 'inches'),
('Waist', 'الخصر', 'inches'),
('Shoulder', 'الكتف', 'inches'),
('Length', 'الطول', 'inches'),
('Sleeve', 'الكم', 'inches'),
('Neck', 'الرقبة', 'inches'),
('Hip', 'الورك', 'inches'),
('Thigh', 'الفخذ', 'inches');

-- Insert services
INSERT INTO services (name, name_arabic, base_price, description) VALUES
('Business Suit', 'بدلة عمل', 120.00, 'Professional business suit tailoring'),
('Wedding Suit', 'بدلة زفاف', 200.00, 'Special occasion wedding suit'),
('Formal Dress', 'فستان رسمي', 85.00, 'Formal dress tailoring'),
('Casual Wear', 'ملابس كاجوال', 60.00, 'Casual clothing alterations'),
('Traditional Thobe', 'ثوب تقليدي', 75.00, 'Traditional Middle Eastern garment'),
('Shirt Tailoring', 'تفصيل قميص', 35.00, 'Custom shirt tailoring');

-- Insert sample customers
INSERT INTO customers (account_number, name, name_arabic, phone, email, address, notes) VALUES
('ACC-2024-001', 'Ahmed Al-Rashid', 'أحمد الراشد', '+965 9999 8888', 'ahmed@email.com', 'Salmiya, Block 2, Street 15', 'Prefers slim fit suits'),
('ACC-2024-002', 'Mohammad Hassan', 'محمد حسن', '+965 7777 6666', 'mohammad@email.com', 'Hawally, Block 5, Street 8', 'Regular customer, wedding specialist'),
('ACC-2024-003', 'Fatima Al-Zahra', 'فاطمة الزهراء', '+965 5555 4444', 'fatima@email.com', 'Jabriya, Block 1, Street 22', 'Formal wear specialist'),
('ACC-2024-004', 'Omar Al-Kuwaiti', 'عمر الكويتي', '+965 3333 2222', 'omar@email.com', 'Salmiya, Block 10, Street 5', 'Prefers traditional styles'),
('ACC-2024-005', 'Aisha Abdullah', 'عائشة عبدالله', '+965 1111 9999', 'aisha@email.com', 'Hawally, Block 3, Street 12', 'Regular alterations customer');

-- Insert sample orders
INSERT INTO orders (invoice_number, customer_id, service_id, arrival_date, delivery_date, amount, payment_status, payment_method, status, colors, notes) VALUES
('INV-2025-001', 1, 1, '2025-01-25', '2025-01-30', 120.00, 'Paid', 'KNET', 'In Progress', 'Navy Blue, Charcoal', 'Customer prefers slim fit'),
('INV-2025-002', 2, 2, '2025-01-22', '2025-01-31', 200.00, 'Unpaid', 'Cash', 'Ready', 'Black, White', 'Wedding on Feb 2nd'),
('INV-2025-003', 3, 3, '2025-01-20', '2025-02-01', 85.00, 'Paid', 'KNET', 'Measuring', 'Burgundy', 'Formal event dress'),
('INV-2025-004', 4, 5, '2025-01-18', '2025-01-28', 75.00, 'Paid', 'Cash', 'Ready', 'White', 'Traditional style preferred'),
('INV-2025-005', 5, 6, '2025-01-15', '2025-01-25', 35.00, 'Unpaid', 'KNET', 'Delivered', 'Light Blue', 'Simple alterations');

-- Insert sample measurements
INSERT INTO measurements (order_id, measurement_name, measurement_value, unit) VALUES
(1, 'Chest', '42', 'inches'),
(1, 'Waist', '36', 'inches'),
(1, 'Shoulder', '18', 'inches'),
(1, 'Length', '30', 'inches'),
(2, 'Chest', '44', 'inches'),
(2, 'Waist', '38', 'inches'),
(2, 'Shoulder', '19', 'inches'),
(2, 'Length', '32', 'inches'),
(3, 'Chest', '36', 'inches'),
(3, 'Waist', '28', 'inches'),
(3, 'Length', '42', 'inches');

-- Insert shop settings
INSERT INTO shop_settings (setting_key, setting_value) VALUES
('shop_name_en', 'Al-Rashid Tailoring'),
('shop_name_ar', 'خياطة الراشد'),
('shop_phone', '+965 2222 3333'),
('shop_email', 'info@alrashidtailoring.com'),
('shop_website', 'www.alrashidtailoring.com'),
('shop_instagram', '@alrashidtailoring'),
('shop_address_en', 'Salmiya, Block 2, Street 15, Kuwait'),
('shop_address_ar', 'السالمية، قطعة 2، شارع 15، الكويت'),
('shop_policies', 'All alterations must be collected within 30 days'),
('default_language', 'english'),
('currency', 'KD'),
('tax_rate', '0.00');

-- Insert sample notifications
INSERT INTO notifications (type, title, message, priority, related_order_id) VALUES
('delivery', 'Delivery Tomorrow', '5 orders are scheduled for delivery tomorrow', 'high', NULL),
('payment', 'Pending Payment', 'Mohammad Hassan has an unpaid invoice of 200 KD', 'medium', 2),
('overdue', 'Overdue Delivery', '1 order is overdue for delivery', 'high', NULL),
('measurement', 'Measurement Appointment', 'Fatima Al-Zahra has a measurement appointment at 2 PM', 'low', 3);
