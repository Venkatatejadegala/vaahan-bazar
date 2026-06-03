-- Sample data for Vahan Bazar

-- Insert sample users
INSERT INTO users (username, email, password, role) VALUES
('admin', 'admin@demo.com', '$2b$10$alg3Ily6BhArfTHkUhwmy.SOBnl.NeqsI8702Ar2TTW9JwoxX4Z.2', 'admin'),
('user1', 'user@demo.com', '$2b$10$alg3Ily6BhArfTHkUhwmy.SOBnl.NeqsI8702Ar2TTW9JwoxX4Z.2', 'user'),
('john_doe', 'john@example.com', '$2b$10$alg3Ily6BhArfTHkUhwmy.SOBnl.NeqsI8702Ar2TTW9JwoxX4Z.2', 'user');

-- Insert sample bikes
INSERT INTO bikes (name, price, brand, fuelType, mileage, image, description, specifications, created_by) VALUES
('Honda Shine 100', 64900, 'Honda', 'Petrol', 65, 'https://th.bing.com/th/id/OIP.rXaYGYbsK773JxF5iBskcwHaEK?w=321&h=180&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Perfect for daily commuting with excellent mileage and reliability.', '{"engine": "99.27cc", "power": "8.31 HP", "torque": "8.63 Nm", "transmission": "4-Speed", "weight": "109 kg"}', 1),
('Bajaj Pulsar 125', 84000, 'Bajaj', 'Petrol', 55, 'https://th.bing.com/th/id/OIP.shG3joMVijakKCciIwyY8gHaE6?w=289&h=191&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Sporty design with powerful performance for city and highway riding.', '{"engine": "124.4cc", "power": "13.5 HP", "torque": "11 Nm", "transmission": "5-Speed", "weight": "144 kg"}', 1),
('TVS Apache RTR 160', 120000, 'TVS', 'Petrol', 45, 'https://th.bing.com/th/id/OIP.WvF10wbadHAVXIX2f5h-9wHaFI?w=268&h=186&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Best in class features with great handling and premium build quality.', '{"engine": "159.7cc", "power": "16.8 HP", "torque": "14.8 Nm", "transmission": "5-Speed", "weight": "152 kg"}', 1),
('Yamaha FZ-S', 122000, 'Yamaha', 'Petrol', 50, 'https://bd.gaadicdn.com/upload/userfiles/images/651e613eabee4.jpg', 'Muscular street fighter with advanced features and aggressive styling.', '{"engine": "149cc", "power": "12.4 HP", "torque": "13.6 Nm", "transmission": "5-Speed", "weight": "137 kg"}', 1),
('Honda CB Hornet 160R', 139000, 'Honda', 'Petrol', 45, 'https://th.bing.com/th/id/OIP.yB-6e3g-AVHWhBSYi2nUSAHaE2?w=279&h=183&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Premium street bike with advanced technology and sporty design.', '{"engine": "162.71cc", "power": "15.5 HP", "torque": "14.5 Nm", "transmission": "5-Speed", "weight": "142 kg"}', 1),
('Bajaj Pulsar NS200', 158000, 'Bajaj', 'Petrol', 40, 'https://th.bing.com/th/id/OIP.oZj5jg2_FxRax5vbw-XbnQHaFL?w=255&h=180&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Performance oriented bike with liquid cooling and advanced features.', '{"engine": "199.5cc", "power": "23.5 HP", "torque": "18.3 Nm", "transmission": "6-Speed", "weight": "156 kg"}', 1),
('Yamaha R15 V4', 182000, 'Yamaha', 'Petrol', 45, 'https://th.bing.com/th/id/OIP.iUyoGiZhB-zCUQXbj6QApAHaE8?w=279&h=186&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Track-inspired sport bike with cutting-edge technology and aerodynamics.', '{"engine": "155cc", "power": "18.4 HP", "torque": "14.2 Nm", "transmission": "6-Speed", "weight": "157 kg"}', 1),
('TVS Apache RR 310', 272000, 'TVS', 'Petrol', 30, 'https://th.bing.com/th/id/OIP.xrPdCVgXydtQLkstZ6YvJgHaFA?w=268&h=181&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Track-focused super sport bike with BMW engine and advanced electronics.', '{"engine": "312.2cc", "power": "34 HP", "torque": "27.3 Nm", "transmission": "6-Speed", "weight": "174 kg"}', 1),
('Hero Electric Flash', 59640, 'Hero', 'Electric', 80, 'https://th.bing.com/th/id/OIP.7_RPEeuEpY1iQOWU8kayCQHaE8?w=294&h=196&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Eco-friendly electric scooter with zero emissions and low running costs.', '{"battery": "2.5 kWh", "range": "85 km", "charging_time": "4-5 hours", "weight": "105 kg"}', 1),
('Ather 450X', 146000, 'Ather', 'Electric', 70, 'https://media.atherenergy.com/450X_StillWhite_Hero_result.webp', 'Smart electric scooter with connected features and premium build quality.', '{"battery": "2.9 kWh", "range": "116 km", "charging_time": "3.35 hours", "weight": "108 kg"}', 1);


-- Insert sample used bikes
INSERT INTO used_bikes (name, price, brand, fuelType, mileage, image, seller, seller_contact, year_of_purchase, condition_rating, description) VALUES
('Honda Shine 125', 38000, 'Honda', 'Petrol', 60, 'https://th.bing.com/th/id/OIP.YILEh7Add52eTzegOivp4AHaEo?w=297&h=186&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Rajesh Kumar', '9876543210', 2020, 4, 'Well maintained bike with service history. Single owner.'),
('Bajaj Pulsar 150', 45000, 'Bajaj', 'Petrol', 45, 'https://th.bing.com/th/id/OIP.s-_ddcZsdJvChpGvhMsSUAHaEJ?w=298&h=180&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Amit Singh', '9876543211', 2019, 3, 'Good condition bike with minor scratches. Regular servicing done.'),
('TVS Apache RTR 180', 72000, 'TVS', 'Petrol', 40, 'https://th.bing.com/th/id/OIP.45STaQV3MXTFpf-jIdEwoAHaFj?w=224&h=180&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Priya Sharma', '9876543212', 2021, 5, 'Excellent condition. Accident free. All original parts.'),
('Yamaha FZ16', 48000, 'Yamaha', 'Petrol', 50, 'https://th.bing.com/th/id/OIP.JbNxLpnc77aVTMIXrAqn5QHaFj?w=227&h=180&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Vikram Patel', '9876543213', 2020, 4, 'Well maintained bike. Recent service done.'),
('Honda CB Unicorn 160', 62000, 'Honda', 'Petrol', 55, 'https://th.bing.com/th/id/OIP.zubz6Tb88hp-JJv22c67oQHaFj?w=218&h=180&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3', 'Suresh Reddy', '9876543214', 2021, 4, 'Single owner bike. All service records available.');


-- Insert sample showrooms
INSERT INTO showrooms (name, address, contact, city, state, pincode, services) VALUES
('Honda City Showroom', '123 Main Street, Near Metro Station', '1800-123-4567', 'Mumbai', 'Maharashtra', '400001', '["Sales", "Service", "Spare Parts", "Test Rides"]'),
('Bajaj Auto Center', '456 Highway Road, Opposite Mall', '1800-234-5678', 'Delhi', 'Delhi', '110001', '["Sales", "Service", "Insurance", "Financing"]'),
('TVS Motors Hub', '789 Industrial Area, Near Hospital', '1800-345-6789', 'Bangalore', 'Karnataka', '560001', '["Sales", "Service", "Warranty", "Accessories"]'),
('Yamaha Premium Store', '321 Shopping Complex, 2nd Floor', '1800-456-7890', 'Chennai', 'Tamil Nadu', '600001', '["Sales", "Service", "Customization", "Test Rides"]'),
('Hero MotoCorp Plaza', '654 Business District, Ground Floor', '1800-567-8901', 'Pune', 'Maharashtra', '411001', '["Sales", "Service", "Insurance", "Financing"]');

-- Insert sample upcoming launches
INSERT INTO upcoming_launches (name, brand, launch_date, image, expected_price, description) VALUES
('Yamaha Aerox E', 'Yamaha', '2026-06-15', 'https://imgd.aeplcdn.com/227x128/n/cw/ec/212487/aerox-e-right-front-three-quarter.jpeg?isig=0&q=80', 255000, 'Upcoming premium electric maxi-scooter from Yamaha, offering performance-oriented electric riding.'),
('KTM RC 350', 'KTM', '2026-06-25', 'https://imgd.aeplcdn.com/227x128/n/cw/ec/220558/rc-350-right-side-view.avif?isig=0&q=80', 295000, 'All-new KTM RC 350 sports motorcycle, bringing track-focused racing dynamics and premium styling.'),
('Yamaha Tenere 700', 'Yamaha', '2026-07-15', 'https://imgd.aeplcdn.com/227x128/bw/models/yamaha-tenere-700.jpg?20190103151915&q=80', 1350000, 'Hardcore adventure motorcycle featuring a rally-bred chassis and punchy CP2 engine.'),
('Triumph Bonneville 400', 'Triumph', '2026-08-15', 'https://imgd.aeplcdn.com/227x128/n/cw/ec/210565/bonneville-350-right-side-view.avif?isig=0&q=80', 210000, 'Modern-classic roadster from Triumph, blending retro styling with refined modern performance.'),
('Royal Enfield Continental GT 450', 'Royal Enfield', '2026-10-15', 'https://imgd.aeplcdn.com/227x128/n/cw/ec/138835/continental-gt-450-right-front-three-quarter.jpeg?isig=0&q=80', 285000, 'Café racer featuring the modern Sherpa 450 liquid-cooled engine and aggressive riding ergonomics.');


-- Insert sample reviews
INSERT INTO reviews (user_id, bike_id, rating, comment) VALUES
(2, 1, 5, 'Excellent bike for daily commuting. Great mileage and comfortable ride.'),
(3, 2, 4, 'Good performance and sporty design. A bit heavy for city traffic.'),
(2, 3, 5, 'Amazing features and build quality. Worth every penny.'),
(3, 4, 4, 'Great bike with good handling. Service network could be better.'),
(2, 5, 5, 'Premium feel and excellent performance. Highly recommended.');

-- Insert sample test ride bookings
INSERT INTO test_ride_bookings (user_id, showroom_id, bike_id, booking_date, booking_time, contact_number, status) VALUES
(2, 1, 1, '2024-01-15', '10:00', '9876543210', 'confirmed'),
(3, 2, 2, '2024-01-16', '14:30', '9876543211', 'pending'),
(2, 3, 3, '2024-01-17', '11:00', '9876543212', 'confirmed');
