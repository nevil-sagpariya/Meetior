-- ============================================================
-- MEETIOR — MySQL Relational Database Schema
-- Database Name: meetior_db
-- Dialect: MySQL 8.0+
-- Engine: InnoDB, Charset: utf8mb4, Collation: utf8mb4_unicode_ci
-- Authoritative Source: 27 Sequelize models in backend/models/
-- Incremental Upgrades: backend/migrations/001_admin_tables.js,
--                       backend/migrations/002_super_admin_system.js
-- ============================================================

CREATE DATABASE IF NOT EXISTS meetior_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE meetior_db;

-- ------------------------------------------------------------
-- 1. Administrative Geography: States (All 28 States + 8 UTs)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS States (
  state_id INT AUTO_INCREMENT PRIMARY KEY,
  state_name VARCHAR(100) NOT NULL UNIQUE,
  state_code VARCHAR(10) NOT NULL,
  type ENUM('State', 'Union Territory') NOT NULL DEFAULT 'State'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 2. Administrative Geography: Districts
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS Districts (
  district_id INT AUTO_INCREMENT PRIMARY KEY,
  state_id INT NOT NULL,
  district_name VARCHAR(100) NOT NULL,
  INDEX districts_state_id (state_id),
  INDEX districts_district_name (district_name),
  CONSTRAINT fk_districts_state FOREIGN KEY (state_id) REFERENCES States(state_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 3. Administrative Geography: Cities, Towns & Localities
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS Cities (
  city_id INT AUTO_INCREMENT PRIMARY KEY,
  district_id INT NOT NULL,
  city_name VARCHAR(100) NOT NULL,
  is_popular TINYINT(1) DEFAULT 0,
  INDEX cities_district_id (district_id),
  INDEX cities_city_name (city_name),
  CONSTRAINT fk_cities_district FOREIGN KEY (district_id) REFERENCES Districts(district_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 4. Administrative Geography: Postal Codes (PIN Codes)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS PostalCodes (
  postal_code_id INT AUTO_INCREMENT PRIMARY KEY,
  pincode VARCHAR(6) NOT NULL,
  state_id INT NOT NULL,
  district_id INT NOT NULL,
  city_id INT NULL,
  post_office_name VARCHAR(150) NULL,
  locality_name VARCHAR(150) NULL,
  INDEX postal_codes_pincode (pincode),
  INDEX postal_codes_state_id (state_id),
  INDEX postal_codes_district_id (district_id),
  INDEX idx_postalcodes_city (city_id),
  CONSTRAINT fk_postalcodes_state FOREIGN KEY (state_id) REFERENCES States(state_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_postalcodes_district FOREIGN KEY (district_id) REFERENCES Districts(district_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_postalcodes_city FOREIGN KEY (city_id) REFERENCES Cities(city_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 5. Event Venues & Physical Locations
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS Locations (
  location_id INT AUTO_INCREMENT PRIMARY KEY,
  venue_name VARCHAR(200) NOT NULL,
  formatted_address VARCHAR(500) NULL,
  locality VARCHAR(100) NULL,
  city VARCHAR(100) NOT NULL,
  district VARCHAR(100) NULL,
  state VARCHAR(100) NULL,
  postal_code VARCHAR(10) NULL,
  country_code VARCHAR(5) DEFAULT 'IN',
  latitude DECIMAL(9, 6) NULL,
  longitude DECIMAL(9, 6) NULL,
  google_place_id VARCHAR(255) NULL,
  discovery_city VARCHAR(100) NULL COMMENT 'City used for browse/discovery filtering (may differ from admin district)',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 6. Users (Attendees, Organizers, Administrators)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS Users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('Attendee', 'Organizer', 'Admin') NOT NULL DEFAULT 'Attendee',
  admin_role ENUM('Super Admin', 'Event Moderator', 'Support Admin', 'Finance Admin') NOT NULL DEFAULT 'Super Admin',
  mfa_enabled TINYINT(1) NOT NULL DEFAULT 0,
  mfa_secret VARCHAR(255) NULL,
  last_login_at DATETIME NULL,
  account_status ENUM('active', 'suspended') NOT NULL DEFAULT 'active',
  profile_image VARCHAR(255) NULL,
  city VARCHAR(100) NULL,
  district VARCHAR(100) NULL,
  state VARCHAR(100) NULL,
  pincode VARCHAR(10) NULL,
  phone_number VARCHAR(15) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 7. Event Categories
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS Categories (
  category_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  slug VARCHAR(80) NOT NULL UNIQUE,
  icon VARCHAR(10) DEFAULT '🎉',
  is_active TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 8. Events
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS Events (
  event_id INT AUTO_INCREMENT PRIMARY KEY,
  organizer_id INT NOT NULL,
  category_id INT NOT NULL,
  location_id INT NULL,
  original_event_id INT NULL COMMENT 'For repeated sessions, points to the original event',
  title VARCHAR(150) NOT NULL,
  description TEXT NULL,
  start_datetime DATETIME NOT NULL,
  end_datetime DATETIME NULL,
  registration_deadline DATETIME NULL,
  capacity INT NULL COMMENT 'null = unlimited',
  price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  currency VARCHAR(5) NOT NULL DEFAULT 'INR',
  status ENUM('Draft', 'Published', 'Ongoing', 'Cancelled', 'Completed') NOT NULL DEFAULT 'Published',
  moderation_status ENUM('Approved', 'Hidden', 'UnderReview') NOT NULL DEFAULT 'Approved',
  special_code_enabled TINYINT(1) DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_events_organizer (organizer_id),
  INDEX idx_events_category (category_id),
  INDEX idx_events_location (location_id),
  INDEX idx_events_original (original_event_id),
  CONSTRAINT fk_events_organizer FOREIGN KEY (organizer_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_events_category FOREIGN KEY (category_id) REFERENCES Categories(category_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_events_location FOREIGN KEY (location_id) REFERENCES Locations(location_id) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_events_original FOREIGN KEY (original_event_id) REFERENCES Events(event_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 9. Event Images (Cover & Optional Sketch Asset Paths)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS EventImages (
  image_id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  original_image_path VARCHAR(500) NULL,
  sketch_image_path VARCHAR(500) NULL,
  generation_status ENUM('Pending', 'Processing', 'Completed', 'Failed') DEFAULT 'Pending',
  generation_error TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_eventimages_event (event_id),
  CONSTRAINT fk_eventimages_event FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 10. Event Interactions (Going, Interested, Saved)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS EventInteractions (
  interaction_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  event_id INT NOT NULL,
  interaction_type ENUM('Going', 'Interested', 'Saved') NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY event_interactions_user_id_event_id_interaction_type (user_id, event_id, interaction_type),
  INDEX idx_eventinteractions_event (event_id),
  CONSTRAINT fk_eventinteractions_user FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_eventinteractions_event FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 11. Event Registrations (Booking Records)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS EventRegistrations (
  registration_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  event_id INT NOT NULL,
  registration_status ENUM('Pending', 'Confirmed', 'Cancelled') NOT NULL DEFAULT 'Pending',
  registered_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  cancelled_at DATETIME NULL,
  UNIQUE KEY event_registrations_user_id_event_id (user_id, event_id),
  INDEX idx_registrations_event (event_id),
  CONSTRAINT fk_registrations_user FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_registrations_event FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 12. Payments (Razorpay Test Mode / Demo Wallet Ledger)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS Payments (
  payment_id INT AUTO_INCREMENT PRIMARY KEY,
  registration_id INT NOT NULL,
  gateway VARCHAR(50) DEFAULT 'razorpay',
  gateway_order_id VARCHAR(255) NULL,
  gateway_payment_id VARCHAR(255) NULL UNIQUE,
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(5) DEFAULT 'INR',
  status ENUM('Pending', 'Completed', 'Failed', 'Refunded') DEFAULT 'Pending',
  payment_mode VARCHAR(50) NULL,
  paid_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_payments_registration (registration_id),
  CONSTRAINT fk_payments_registration FOREIGN KEY (registration_id) REFERENCES EventRegistrations(registration_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 13. Digital Event Tickets (Cryptographic Passes)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS EventTickets (
  ticket_id INT AUTO_INCREMENT PRIMARY KEY,
  registration_id INT NOT NULL UNIQUE,
  public_ticket_number VARCHAR(30) NOT NULL UNIQUE,
  qr_token_hash VARCHAR(255) NOT NULL UNIQUE,
  ticket_status ENUM('Valid', 'Used', 'Cancelled', 'Expired') DEFAULT 'Valid',
  issued_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  invalidated_at DATETIME NULL,
  CONSTRAINT fk_eventtickets_registration FOREIGN KEY (registration_id) REFERENCES EventRegistrations(registration_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 14. Event Check-Ins (Atomic Attendance Verification)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS EventCheckIns (
  checkin_id INT AUTO_INCREMENT PRIMARY KEY,
  ticket_id INT NOT NULL UNIQUE,
  event_id INT NOT NULL,
  checked_in_by INT NOT NULL,
  checked_in_at DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_eventcheckins_event (event_id),
  INDEX idx_eventcheckins_scanner (checked_in_by),
  CONSTRAINT fk_eventcheckins_ticket FOREIGN KEY (ticket_id) REFERENCES EventTickets(ticket_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_eventcheckins_event FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_eventcheckins_scanner FOREIGN KEY (checked_in_by) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 15. Second Chance: Attendee Repeat-Session Requests
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS SecondChanceRequests (
  request_id INT AUTO_INCREMENT PRIMARY KEY,
  original_event_id INT NOT NULL,
  user_id INT NOT NULL,
  message TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY second_chance_requests_original_event_id_user_id (original_event_id, user_id),
  INDEX idx_secondchance_user (user_id),
  CONSTRAINT fk_secondchance_req_event FOREIGN KEY (original_event_id) REFERENCES Events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_secondchance_req_user FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 16. Second Chance: Organizer Responses
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS SecondChanceResponses (
  response_id INT AUTO_INCREMENT PRIMARY KEY,
  original_event_id INT NOT NULL UNIQUE,
  organizer_id INT NOT NULL,
  status ENUM('Considering', 'Planning', 'Not Possible') DEFAULT 'Considering',
  response_message TEXT NULL,
  new_session_event_id INT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_secondchance_resp_org (organizer_id),
  INDEX idx_secondchance_resp_new_event (new_session_event_id),
  CONSTRAINT fk_secondchance_resp_event FOREIGN KEY (original_event_id) REFERENCES Events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_secondchance_resp_org FOREIGN KEY (organizer_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_secondchance_resp_session FOREIGN KEY (new_session_event_id) REFERENCES Events(event_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 17. Community Demand Engine: Event Demands
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS EventDemands (
  demand_id INT AUTO_INCREMENT PRIMARY KEY,
  created_by INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT NULL,
  category_id INT NULL,
  city VARCHAR(100) NOT NULL,
  preferred_location VARCHAR(255) NULL,
  preferred_date DATE NULL,
  status ENUM('Open', 'Considering', 'Planning', 'Fulfilled', 'Not Possible') DEFAULT 'Open',
  linked_event_id INT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_demands_creator (created_by),
  INDEX idx_demands_category (category_id),
  INDEX idx_demands_linked_event (linked_event_id),
  CONSTRAINT fk_demands_creator FOREIGN KEY (created_by) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_demands_category FOREIGN KEY (category_id) REFERENCES Categories(category_id) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_demands_linked_event FOREIGN KEY (linked_event_id) REFERENCES Events(event_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 18. Community Demand Engine: Supporters (Upvotes)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS DemandSupporters (
  supporter_id INT AUTO_INCREMENT PRIMARY KEY,
  demand_id INT NOT NULL,
  user_id INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY demand_supporters_demand_id_user_id (demand_id, user_id),
  INDEX idx_demandsupporters_user (user_id),
  CONSTRAINT fk_demandsupporters_demand FOREIGN KEY (demand_id) REFERENCES EventDemands(demand_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_demandsupporters_user FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 19. Community Demand Engine: Organizer Responses
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS DemandResponses (
  response_id INT AUTO_INCREMENT PRIMARY KEY,
  demand_id INT NOT NULL,
  organizer_id INT NOT NULL,
  status ENUM('Considering', 'Planning', 'Fulfilled', 'Not Possible') DEFAULT 'Considering',
  response_message TEXT NULL,
  linked_event_id INT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_demandresponses_demand (demand_id),
  INDEX idx_demandresponses_organizer (organizer_id),
  INDEX idx_demandresponses_linked_event (linked_event_id),
  CONSTRAINT fk_demandresponses_demand FOREIGN KEY (demand_id) REFERENCES EventDemands(demand_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_demandresponses_organizer FOREIGN KEY (organizer_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_demandresponses_linked_event FOREIGN KEY (linked_event_id) REFERENCES Events(event_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 20. In-App Notifications
--    (Note: related_demand_id stores optional demand ID without a DB FK constraint)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS Notifications (
  notification_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  notification_type VARCHAR(80) NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  related_event_id INT NULL,
  related_demand_id INT NULL,
  is_read TINYINT(1) DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_notifications_user (user_id),
  INDEX idx_notifications_event (related_event_id),
  CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_notifications_event FOREIGN KEY (related_event_id) REFERENCES Events(event_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 21. Automatic Notification Deliveries (Scheduler Ledger)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS NotificationDeliveries (
  delivery_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  event_id INT NOT NULL,
  notification_type VARCHAR(80) NOT NULL,
  reminder_offset VARCHAR(50) NULL COMMENT 'e.g. 2d, 1d, 2h',
  scheduled_for DATETIME NOT NULL,
  delivered_at DATETIME NULL,
  status ENUM('Pending', 'Delivered', 'Skipped') DEFAULT 'Pending',
  deduplication_key VARCHAR(255) NOT NULL UNIQUE COMMENT 'user_id:event_id:type:offset',
  INDEX idx_notifdeliveries_user (user_id),
  INDEX idx_notifdeliveries_event (event_id),
  CONSTRAINT fk_notifdeliveries_user FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_notifdeliveries_event FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 22. Verified Event Reviews (Post-Attendance Feedback)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS EventReviews (
  review_id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  user_id INT NOT NULL,
  rating TINYINT NOT NULL,
  comment TEXT NULL,
  status ENUM('approved', 'flagged', 'hidden') NOT NULL DEFAULT 'approved',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY event_reviews_event_id_user_id (event_id, user_id),
  INDEX idx_eventreviews_user (user_id),
  CONSTRAINT fk_eventreviews_event FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_eventreviews_user FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 23. Reports (Community Content & Safety Reports)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS Reports (
  report_id INT AUTO_INCREMENT PRIMARY KEY,
  reporter_id INT NOT NULL,
  target_type ENUM('event', 'organizer', 'user', 'review', 'demand') NOT NULL,
  target_id INT NOT NULL,
  reason VARCHAR(100) NOT NULL,
  description TEXT NULL,
  status ENUM('pending', 'reviewed', 'resolved', 'dismissed') NOT NULL DEFAULT 'pending',
  reviewed_by INT NULL,
  reviewed_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_reports_reporter (reporter_id),
  INDEX idx_reports_reviewer (reviewed_by),
  CONSTRAINT fk_reports_reporter FOREIGN KEY (reporter_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_reports_reviewer FOREIGN KEY (reviewed_by) REFERENCES Users(user_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 24. Event Moderation (Admin Action Log)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS EventModeration (
  moderation_id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  admin_id INT NOT NULL,
  action ENUM('hide', 'restore', 'flag') NOT NULL,
  reason TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_eventmoderation_event (event_id),
  INDEX idx_eventmoderation_admin (admin_id),
  CONSTRAINT fk_eventmoderation_event FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_eventmoderation_admin FOREIGN KEY (admin_id) REFERENCES Users(user_id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 25. Admin Audit Logs (Immutable Governance Ledger)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS AdminAuditLogs (
  audit_id INT AUTO_INCREMENT PRIMARY KEY,
  admin_id INT NOT NULL,
  action VARCHAR(100) NOT NULL,
  target_type VARCHAR(50) NOT NULL,
  target_id INT NOT NULL,
  reason TEXT NULL,
  metadata_json JSON NULL,
  ip_address VARCHAR(45) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_adminauditlogs_admin (admin_id),
  CONSTRAINT fk_adminauditlogs_admin FOREIGN KEY (admin_id) REFERENCES Users(user_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 26. Platform Settings (Dynamic Economics & Policy Config)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS PlatformSettings (
  setting_id INT AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value TEXT NOT NULL,
  category VARCHAR(50) NOT NULL DEFAULT 'system',
  description VARCHAR(255) NULL,
  updated_by INT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_platformsettings_updated_by (updated_by),
  CONSTRAINT fk_platformsettings_updater FOREIGN KEY (updated_by) REFERENCES Users(user_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 27. Admin Role Permissions (Granular RBAC Matrix)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS AdminRolePermissions (
  permission_id INT AUTO_INCREMENT PRIMARY KEY,
  role_name ENUM('Super Admin', 'Event Moderator', 'Support Admin', 'Finance Admin') NOT NULL,
  permission_key VARCHAR(100) NOT NULL,
  description VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY admin_role_permissions_role_name_permission_key (role_name, permission_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
