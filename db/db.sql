-- Create the database
CREATE DATABASE db;

-- Use the database
USE db;

-- Create the tables
CREATE TABLE roles (
    role_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50),
    description TEXT
);

CREATE TABLE organisations (
    organisation_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    description TEXT
);

CREATE TABLE users (
    username VARCHAR(50) PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    password VARCHAR(255),
    email VARCHAR(100),
    role_id INT,
    FOREIGN KEY (role_id) REFERENCES roles(role_id) ON DELETE CASCADE
);

CREATE TABLE events (
    event_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    summary TEXT,
    description TEXT,
    datetime DATETIME,
    location VARCHAR(100),
    status ENUM('public', 'private'),
    organisation_id INT,
    FOREIGN KEY (organisation_id) REFERENCES organisations(organisation_id) ON DELETE CASCADE
);

CREATE TABLE posts (
    post_id INT PRIMARY KEY AUTO_INCREMENT,
    organisation_id INT,
    title VARCHAR(100),
    timestamp DATETIME,
    text TEXT,
    status ENUM('public', 'private'),
    FOREIGN KEY (organisation_id) REFERENCES organisations(organisation_id) ON DELETE CASCADE
);

CREATE TABLE event_rsvps (
    rsvp_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id VARCHAR(50),
    event_id INT,
    FOREIGN KEY (user_id) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE
);

CREATE TABLE organisation_records (
    record_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id VARCHAR(50),
    organisation_id INT,
	post_notification BOOLEAN DEFAULT FALSE,
    event_notification BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (organisation_id) REFERENCES organisations(organisation_id) ON DELETE CASCADE
);

-- Insert roles
INSERT INTO roles (role_id, name, description) VALUES
(1, 'admin', 'Volunteer role with the ability to participate in events.'),
(2, 'manager', 'Manager role with privileges to create and manage events and posts.'),
(3, 'admin', 'Administrator role with full access to the system.');

-- Insert users
INSERT INTO users (username, first_name, last_name, password, email, role_id) VALUES
('user', 'user','user','$argon2id$v=19$m=65536,t=3,p=4$z094oZ4zGvb4/jKg1DWwuA$FPwB76Jckpm+omRnWf8ma59RJn8qnaORg93jVosT27I', 'user@gmail.com', 1),
('manager', 'manager','manager','$argon2id$v=19$m=65536,t=3,p=4$pjTL8jM4vzIFx/TPoYL4rA$ikDE2gZZnhWw7YVMqTSs02+zGj18NbB2bCJDcOud8KA', 'manager@gmail.com', 2),
('admin', 'admin','admin','$argon2id$v=19$m=65536,t=3,p=4$meUn4qjAQtUwY+bI3lQ37A$BaPuZDkdxGjrz4ufQRKKLf7XXpCmacg4qLjcydWzFgU', 'admin@gmail.com', 3);

-- Insert organisations
INSERT INTO organisations (organisation_id, name, description) VALUES
(1, 'Community Clean Up', 'An organisation dedicated to cleaning up local communities by organizing regular cleanup events.'),
(2, 'Food Bank', 'An organisation focused on collecting and distributing food to those in need within the community.'),
(3, 'Animal Rescue', 'An organisation aimed at rescuing stray animals and finding them loving homes.');


-- Insert events for Community Clean Up
INSERT INTO events (event_id, name, summary, description, datetime, location, status, organisation_id) VALUES
(1, 'Park Cleanup', 'Join us to clean up the local park.', 'We are organizing a park cleanup event to make our community park a better place for everyone. All volunteers are welcome to participate in this event. We will provide all necessary equipment including gloves, trash bags, and safety vests. Snacks and drinks will be available for all volunteers. Let’s come together to make our park a cleaner and safer place for everyone to enjoy.', '2024-06-15 09:00:00', 'Central Park', 'public', 1),
(2, 'Beach Cleanup', 'Help us clean up the beach.', 'Join our efforts to clean up the local beach. This is a great opportunity to contribute to the community and enjoy a day at the beach. Volunteers will be provided with all necessary supplies including gloves, trash bags, and sunscreen. We will also have water and snacks available to keep everyone hydrated and energized. Let’s work together to keep our beaches clean and beautiful for everyone to enjoy.', '2024-07-01 10:00:00', 'Sunny Beach', 'public', 1),
(3, 'Neighborhood Cleanup', 'Clean up your neighborhood.', 'We are organizing a neighborhood cleanup event. This event aims to bring together community members to clean up the streets and public areas in our neighborhood. Volunteers will be provided with all necessary equipment and safety gear. Refreshments will be available for all participants. This is a great way to meet your neighbors and contribute to making our community a better place to live.', '2024-07-15 08:00:00', 'Downtown Area', 'public', 1);

-- Insert events for Food Bank
INSERT INTO events (event_id, name, summary, description, datetime, location, status, organisation_id) VALUES
(4, 'Food Drive', 'Help us collect and distribute food to those in need.', 'Our food drive event aims to collect non-perishable food items and distribute them to families in need. Volunteers are needed to help with the collection, sorting, and distribution of food items. This event is a great opportunity to make a positive impact on the lives of those in need in our community. Please come and help us make a difference.', '2024-06-20 10:00:00', 'Community Center', 'public', 2),
(5, 'Soup Kitchen', 'Serve meals to those in need.', 'Join us at the soup kitchen to serve hot meals to the community. Volunteers will be involved in meal preparation, serving, and cleanup. This is a wonderful opportunity to provide a warm meal and a friendly face to those who need it most. We welcome volunteers of all ages to come and help us serve the community.', '2024-07-05 12:00:00', 'Local Soup Kitchen', 'public', 2),
(6, 'Food Packing', 'Pack food for distribution.', 'Help us pack food items that will be distributed to families in need. Volunteers will assist with sorting and packing food items into boxes. This event is crucial to our efforts in ensuring that no one in our community goes hungry. Join us at our warehouse to lend a helping hand. Your support is greatly appreciated.', '2024-07-20 09:00:00', 'Food Bank Warehouse', 'private', 2);

-- Insert events for Animal Rescue
INSERT INTO events (event_id, name, summary, description, datetime, location, status, organisation_id) VALUES
(7, 'Pet Adoption Day', 'Assist in finding loving homes for rescued pets.', 'Join us for a day dedicated to finding loving homes for our rescued pets. Volunteers are needed to help with the adoption process, including setting up the venue, managing paperwork, and interacting with potential adopters. This event is a wonderful opportunity to make a difference in the lives of these animals. Your help can make a huge impact.', '2024-06-25 11:00:00', 'Animal Shelter', 'private', 3),
(8, 'Fundraising Gala', 'Support our animal rescue efforts.', 'Attend our fundraising gala to support the animal rescue. This formal event will include dinner, a silent auction, and entertainment. All proceeds will go towards our animal rescue operations. Volunteers are needed to help with event setup, registration, and managing the auction. Your support will help us save more animals and provide them with the care they need.', '2024-07-10 18:00:00', 'Grand Hotel', 'public', 3),
(9, 'Volunteer Training', 'Training session for new volunteers.', 'We are hosting a training session for new volunteers. Learn how you can help at our shelter, from animal care to administrative tasks. This session will provide all the necessary information and skills to get started as a volunteer. Refreshments will be provided. We look forward to welcoming you to our team.', '2024-07-25 14:00:00', 'Animal Shelter', 'public', 3);


-- Insert posts for Community Clean Up
INSERT INTO posts (post_id, organisation_id, title, timestamp, text, status) VALUES
(1, 1, 'Volunteers needed for park cleanup', '2024-06-09 10:00:00', 'We need more volunteers for our upcoming park cleanup event. Please sign up if you can help make our park beautiful again. All necessary equipment will be provided, and refreshments will be available for all volunteers. This is a great opportunity to give back to the community and make a tangible difference.', 'public'),
(2, 1, 'Beach cleanup event details', '2024-06-10 11:00:00', 'Join us for a beach cleanup event. Let’s keep our beaches clean and safe for everyone. We will provide all necessary supplies including gloves, trash bags, and sunscreen. Snacks and water will be available for all participants. This event is a great way to enjoy the beach while making a positive impact.', 'public'),
(3, 1, 'Neighborhood cleanup volunteers', '2024-06-11 12:00:00', 'We are looking for volunteers to help clean up the downtown area. Your participation is greatly appreciated. Volunteers will be provided with all necessary equipment and safety gear. This is a fantastic opportunity to meet your neighbors and contribute to the cleanliness of our community.', 'public');

-- Insert posts for Food Bank
INSERT INTO posts (post_id, organisation_id, title, timestamp, text, status) VALUES
(4, 2, 'Food drive donations needed', '2024-06-12 10:00:00', 'We are accepting food donations for our upcoming food drive. Every little bit helps, so please contribute if you can. Non-perishable food items such as canned goods, pasta, and rice are particularly needed. Your donations will make a big difference in the lives of families in our community.', 'public'),
(5, 2, 'Soup kitchen volunteers', '2024-06-13 11:00:00', 'We need volunteers to help serve meals at the soup kitchen. Sign up today to make a difference. Volunteers will assist with meal preparation, serving, and cleanup. This is a great opportunity to provide a warm meal and a friendly face to those in need.', 'public'),
(6, 2, 'Food packing event', '2024-06-14 12:00:00', 'Join us for a food packing event at our warehouse. Help us prepare food items for distribution. Volunteers will assist with sorting and packing food items into boxes. This event is crucial to our efforts in ensuring that no one in our community goes hungry.', 'public');

-- Insert posts for Animal Rescue
INSERT INTO posts (post_id, organisation_id, title, timestamp, text, status) VALUES
(7, 3, 'Pet adoption event volunteers', '2024-06-15 10:00:00', 'Our pet adoption day is coming up soon, and we need volunteers to help with the event. Come and join us in finding homes for these wonderful pets. Volunteers will assist with setting up the venue, managing paperwork, and interacting with potential adopters. Your help can make a huge difference in the lives of these animals.', 'public'),
(8, 3, 'Fundraising gala tickets', '2024-06-16 11:00:00', 'Tickets for our fundraising gala are now available. Support our animal rescue efforts by attending this special event. The gala will include dinner, a silent auction, and entertainment. All proceeds will go towards our rescue operations, helping us save more animals.', 'public'),
(9, 3, 'Volunteer training session', '2024-06-17 12:00:00', 'We are hosting a volunteer training session for new members. Learn how you can contribute to our animal rescue operations. The session will cover everything from animal care to administrative tasks. Refreshments will be provided. We look forward to welcoming you to our team.', 'public');

-- Insert event RSVPs
INSERT INTO event_rsvps (user_id, event_id) VALUES
('user', 1),
('user', 3),
('user', 7),
('user', 2),
('user', 5),
('user', 8),
('user', 3),
('user', 6);

-- Insert organisation records
INSERT INTO organisation_records (user_id, organisation_id) VALUES
('user', 1),
('user', 2),
('user', 3),
('manager', 1);