# Meetior Database Schema Documentation

**Database System:** MySQL 8.0+  
**Database Name:** `meetior_db`  
**ORM:** Sequelize (Node.js)  
**Default Engine:** InnoDB  
**Default Charset / Collation:** `utf8mb4` / `utf8mb4_unicode_ci`  

## Architecture Overview: Models, Tables, Migrations & Associations

- **Sequelize Models (27):** Defined in individual files under `backend/models/` and registered in `backend/models/index.js`.
- **MySQL Tables (27):** One table per Sequelize model (`sequelize.sync()` creates all 27 tables directly; `database/schema.sql` mirrors the same 27 DDL definitions).
- **Migrations (2):** `backend/migrations/001_admin_tables.js` and `backend/migrations/002_super_admin_system.js` are standalone incremental `ALTER TABLE` / `CREATE TABLE IF NOT EXISTS` scripts for upgrading older pre-admin databases without data loss.
- **Associations:** Configured in `backend/models/index.js`. Most relations carry MySQL `FOREIGN KEY` constraints; polymorphic/reference integer columns (`Notifications.related_demand_id`, `Reports.target_id`, `AdminAuditLogs.target_id`) store entity IDs without database-level foreign key constraints.

---

## 1. Administrative Geography & Location Reference

### `States` (`Model: State`)
Stores Indian States and Union Territories (`timestamps: false`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `state_id` | INT | PK, Auto Increment | Primary key |
| `state_name` | VARCHAR(100) | NOT NULL, UNIQUE | Full state / UT name |
| `state_code` | VARCHAR(10) | NOT NULL | ISO / Postal state code (e.g., GJ, MH, DL) |
| `type` | ENUM | NOT NULL, Default: `'State'` | `'State'`, `'Union Territory'` |

### `Districts` (`Model: District`)
Official administrative districts belonging to Indian states (`timestamps: false`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `district_id` | INT | PK, Auto Increment | Primary key |
| `state_id` | INT | NOT NULL, Indexed, FK → `States(state_id)` (`ON DELETE CASCADE`) | Parent state |
| `district_name` | VARCHAR(100) | NOT NULL, Indexed | District name (e.g., Gandhinagar, Surat) |

### `Cities` (`Model: City`)
Cities, towns, and verified localities mapped under districts (`timestamps: false`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `city_id` | INT | PK, Auto Increment | Primary key |
| `district_id` | INT | NOT NULL, Indexed, FK → `Districts(district_id)` (`ON DELETE CASCADE`) | Administrative district |
| `city_name` | VARCHAR(100) | NOT NULL, Indexed | City, town, or locality name |
| `is_popular` | TINYINT(1) | NULL, Default: `0` | Popular discovery city highlight flag |

### `PostalCodes` (`Model: PostalCode`)
Indian PIN code directory providing address suggestions (`timestamps: false`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `postal_code_id` | INT | PK, Auto Increment | Primary key |
| `pincode` | VARCHAR(6) | NOT NULL, Indexed | 6-digit Indian Postal Index Number |
| `state_id` | INT | NOT NULL, Indexed, FK → `States(state_id)` (`ON DELETE CASCADE`) | Resolved state |
| `district_id` | INT | NOT NULL, Indexed, FK → `Districts(district_id)` (`ON DELETE CASCADE`) | Resolved district |
| `city_id` | INT | NULL, FK → `Cities(city_id)` (`ON DELETE SET NULL`) | Optional associated city/town |
| `post_office_name` | VARCHAR(150) | NULL | Official postal delivery office |
| `locality_name` | VARCHAR(150) | NULL | Neighborhood / locality |

### `Locations` (`Model: Location`)
Physical event venues, coordinates, and discovery city mappings (`created_at`, `updated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `location_id` | INT | PK, Auto Increment | Primary key |
| `venue_name` | VARCHAR(200) | NOT NULL | Venue name (e.g., Sabarmati Riverfront) |
| `formatted_address` | VARCHAR(500) | NULL | Full address string |
| `locality` | VARCHAR(100) | NULL | Neighborhood or sector |
| `city` | VARCHAR(100) | NOT NULL | Administrative venue city |
| `district` | VARCHAR(100) | NULL | Venue district |
| `state` | VARCHAR(100) | NULL | Venue state |
| `postal_code` | VARCHAR(10) | NULL | PIN code |
| `country_code` | VARCHAR(5) | NULL, Default: `'IN'` | ISO country code |
| `latitude` | DECIMAL(9,6) | NULL | Optional geographic latitude |
| `longitude` | DECIMAL(9,6) | NULL | Optional geographic longitude |
| `google_place_id` | VARCHAR(255) | NULL | Optional Place identifier |
| `discovery_city` | VARCHAR(100) | NULL | Discovery city bucket used for filtering |
| `created_at` | DATETIME | NOT NULL | Creation timestamp |
| `updated_at` | DATETIME | NOT NULL | Last update timestamp |

---

## 2. Authentication, Users & Roles

### `Users` (`Model: User`)
Registered accounts across Attendee, Organizer, and Admin tiers (`created_at`, `updated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `user_id` | INT | PK, Auto Increment | Primary key |
| `name` | VARCHAR(100) | NOT NULL | Full user name (validated 2–100 chars) |
| `email` | VARCHAR(150) | NOT NULL, UNIQUE | Normalized unique email |
| `password_hash` | VARCHAR(255) | NOT NULL | Bcrypt hashed password |
| `role` | ENUM | NOT NULL, Default: `'Attendee'` | `'Attendee'`, `'Organizer'`, `'Admin'` |
| `admin_role` | ENUM | NOT NULL, Default: `'Super Admin'` | `'Super Admin'`, `'Event Moderator'`, `'Support Admin'`, `'Finance Admin'` |
| `mfa_enabled` | TINYINT(1) | NOT NULL, Default: `0` | TOTP MFA activation status |
| `mfa_secret` | VARCHAR(255) | NULL | Base32 TOTP secret (when MFA enabled) |
| `last_login_at` | DATETIME | NULL | Last successful login timestamp |
| `account_status` | ENUM | NOT NULL, Default: `'active'` | `'active'`, `'suspended'` |
| `profile_image` | VARCHAR(255) | NULL | Path to uploaded avatar image |
| `city` | VARCHAR(100) | NULL | Home city |
| `district` | VARCHAR(100) | NULL | Home district |
| `state` | VARCHAR(100) | NULL | Home state |
| `pincode` | VARCHAR(10) | NULL | Postal PIN code |
| `phone_number` | VARCHAR(15) | NULL | 10-digit Indian mobile number |
| `created_at` | DATETIME | NOT NULL | Account creation timestamp |
| `updated_at` | DATETIME | NOT NULL | Last update timestamp |

---

## 3. Events & Discovery

### `Categories` (`Model: Category`)
Event taxonomies for filtering and exploration (`timestamps: false`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `category_id` | INT | PK, Auto Increment | Primary key |
| `name` | VARCHAR(80) | NOT NULL, UNIQUE | Display name (e.g., Art & Workshops) |
| `slug` | VARCHAR(80) | NOT NULL, UNIQUE | URL/filter slug |
| `icon` | VARCHAR(10) | NULL, Default: `'🎉'` | Emoji / icon |
| `is_active` | TINYINT(1) | NULL, Default: `1` | Active visibility flag |

### `Events` (`Model: Event`)
Core event listings with lifecycle and moderation states (`created_at`, `updated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `event_id` | INT | PK, Auto Increment | Primary key |
| `organizer_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Event creator |
| `category_id` | INT | NOT NULL, FK → `Categories(category_id)` (`ON DELETE CASCADE`) | Event category |
| `location_id` | INT | NULL, FK → `Locations(location_id)` (`ON DELETE SET NULL`) | Optional venue record |
| `original_event_id` | INT | NULL, FK → `Events(event_id)` (`ON DELETE SET NULL`) | Parent event for repeat sessions |
| `title` | VARCHAR(150) | NOT NULL | Event headline (validated 3–150 chars) |
| `description` | TEXT | NULL | Full event description |
| `start_datetime` | DATETIME | NOT NULL | Event start timestamp |
| `end_datetime` | DATETIME | NULL | Event end timestamp |
| `registration_deadline` | DATETIME | NULL | Optional registration cutoff |
| `capacity` | INT | NULL | Seat capacity (`NULL` = unlimited) |
| `price` | DECIMAL(10,2) | NOT NULL, Default: `0.00` | Ticket price (`0.00` = free) |
| `currency` | VARCHAR(5) | NOT NULL, Default: `'INR'` | Currency code |
| `status` | ENUM | NOT NULL, Default: `'Published'` | `'Draft'`, `'Published'`, `'Ongoing'`, `'Cancelled'`, `'Completed'` |
| `moderation_status` | ENUM | NOT NULL, Default: `'Approved'` | `'Approved'`, `'Hidden'`, `'UnderReview'` |
| `special_code_enabled` | TINYINT(1) | NULL, Default: `0` | Optional access code flag |
| `created_at` | DATETIME | NOT NULL | Creation timestamp |
| `updated_at` | DATETIME | NOT NULL | Modification timestamp |

### `EventImages` (`Model: EventImage`)
Event cover images and optional sketch asset paths (`created_at`, `updated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `image_id` | INT | PK, Auto Increment | Primary key |
| `event_id` | INT | NOT NULL, FK → `Events(event_id)` (`ON DELETE CASCADE`) | Associated event |
| `original_image_path` | VARCHAR(500) | NULL | Uploaded cover path (`/uploads/...`) |
| `sketch_image_path` | VARCHAR(500) | NULL | Optional generated sketch asset path |
| `generation_status` | ENUM | NULL, Default: `'Pending'` | `'Pending'`, `'Processing'`, `'Completed'`, `'Failed'` |
| `generation_error` | TEXT | NULL | Failure detail if generation failed |
| `created_at` | DATETIME | NOT NULL | Creation timestamp |
| `updated_at` | DATETIME | NOT NULL | Last update timestamp |

### `EventInteractions` (`Model: EventInteraction`)
Attendee interactions (`Going`, `Interested`, `Saved`; `created_at` only).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `interaction_id` | INT | PK, Auto Increment | Primary key |
| `user_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Interacting user |
| `event_id` | INT | NOT NULL, FK → `Events(event_id)` (`ON DELETE CASCADE`) | Target event |
| `interaction_type` | ENUM | NOT NULL | `'Going'`, `'Interested'`, `'Saved'` |
| `created_at` | DATETIME | NOT NULL | Timestamp |
| *Composite* | UNIQUE | `UNIQUE(user_id, event_id, interaction_type)` | Prevents duplicate actions per type |

---

## 4. Bookings, Payments & Tickets

### `EventRegistrations` (`Model: EventRegistration`)
Attendee reservations and seat allocations (`timestamps: false`, custom `registered_at` / `cancelled_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `registration_id` | INT | PK, Auto Increment | Primary key |
| `user_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Registered attendee |
| `event_id` | INT | NOT NULL, FK → `Events(event_id)` (`ON DELETE CASCADE`) | Registered event |
| `registration_status` | ENUM | NOT NULL, Default: `'Pending'` | `'Pending'`, `'Confirmed'`, `'Cancelled'` |
| `registered_at` | DATETIME | NULL | Registration timestamp (JS default `NOW()`) |
| `cancelled_at` | DATETIME | NULL | Cancellation timestamp |
| *Composite* | UNIQUE | `UNIQUE(user_id, event_id)` | One booking row per user per event |

### `Payments` (`Model: Payment`)
Payment transaction ledger (`created_at` only). Supports Razorpay test mode and local simulated/demo wallet payments.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `payment_id` | INT | PK, Auto Increment | Primary key |
| `registration_id` | INT | NOT NULL, FK → `EventRegistrations(registration_id)` (`ON DELETE CASCADE`) | Booking reference |
| `gateway` | VARCHAR(50) | NULL, Default: `'razorpay'` | Gateway (`razorpay`, `demo_wallet`, etc.) |
| `gateway_order_id` | VARCHAR(255) | NULL | Gateway order ID |
| `gateway_payment_id` | VARCHAR(255) | NULL, UNIQUE | Gateway payment / receipt ID |
| `amount` | DECIMAL(10,2) | NOT NULL | Amount charged |
| `currency` | VARCHAR(5) | NULL, Default: `'INR'` | Currency code |
| `status` | ENUM | NULL, Default: `'Pending'` | `'Pending'`, `'Completed'`, `'Failed'`, `'Refunded'` |
| `payment_mode` | VARCHAR(50) | NULL | Payment mode / method |
| `paid_at` | DATETIME | NULL | Completion timestamp |
| `created_at` | DATETIME | NOT NULL | Order initiation timestamp |

### `EventTickets` (`Model: EventTicket`)
Cryptographic digital event passes (`timestamps: false`, custom `issued_at` / `invalidated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `ticket_id` | INT | PK, Auto Increment | Primary key |
| `registration_id` | INT | NOT NULL, UNIQUE, FK → `EventRegistrations(registration_id)` (`ON DELETE CASCADE`) | 1:1 registration link |
| `public_ticket_number` | VARCHAR(30) | NOT NULL, UNIQUE | Public pass serial (e.g., `MTR-YYYYMMDD-XXXXXX`) |
| `qr_token_hash` | VARCHAR(255) | NOT NULL, UNIQUE | SHA-256 hash of issued pass token |
| `ticket_status` | ENUM | NULL, Default: `'Valid'` | `'Valid'`, `'Used'`, `'Cancelled'`, `'Expired'` |
| `issued_at` | DATETIME | NULL | Issuance timestamp (JS default `NOW()`) |
| `invalidated_at` | DATETIME | NULL | Cancellation/invalidation timestamp |

### `EventCheckIns` (`Model: EventCheckIn`)
Atomic gate attendance verification (`timestamps: false`, custom `checked_in_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `checkin_id` | INT | PK, Auto Increment | Primary key |
| `ticket_id` | INT | NOT NULL, UNIQUE, FK → `EventTickets(ticket_id)` (`ON DELETE CASCADE`) | Verified pass (1:1 prevents double scan) |
| `event_id` | INT | NOT NULL, FK → `Events(event_id)` (`ON DELETE CASCADE`) | Event checked in to |
| `checked_in_by` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Organizer/scanner user ID |
| `checked_in_at` | DATETIME | NULL | Scan timestamp (JS default `NOW()`) |

---

## 5. Community Features (Second Chance & Demand Engine)

### `SecondChanceRequests` (`Model: SecondChanceRequest`)
Attendee requests for repeat sessions of completed or cancelled events (`created_at`, `updated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `request_id` | INT | PK, Auto Increment | Primary key |
| `original_event_id` | INT | NOT NULL, FK → `Events(event_id)` (`ON DELETE CASCADE`) | Target past event |
| `user_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Requesting user |
| `message` | TEXT | NULL | Optional request message |
| `created_at` | DATETIME | NOT NULL | Request timestamp |
| `updated_at` | DATETIME | NOT NULL | Update timestamp |
| *Composite* | UNIQUE | `UNIQUE(original_event_id, user_id)` | One request per user per event |

### `SecondChanceResponses` (`Model: SecondChanceResponse`)
Organizer status updates and linked new sessions (`updated_at` only; `createdAt: false`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `response_id` | INT | PK, Auto Increment | Primary key |
| `original_event_id` | INT | NOT NULL, UNIQUE, FK → `Events(event_id)` (`ON DELETE CASCADE`) | Target past event |
| `organizer_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Responding organizer |
| `status` | ENUM | NULL, Default: `'Considering'` | `'Considering'`, `'Planning'`, `'Not Possible'` |
| `response_message` | TEXT | NULL | Note to community requesters |
| `new_session_event_id` | INT | NULL, FK → `Events(event_id)` (`ON DELETE SET NULL`) | Optional repeat session event |
| `updated_at` | DATETIME | NOT NULL | Update timestamp |

### `EventDemands` (`Model: EventDemand`)
Community-originated event proposals (`created_at`, `updated_at`). Supporter counts are derived via `DemandSupporters`.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `demand_id` | INT | PK, Auto Increment | Primary key |
| `created_by` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Requesting user |
| `title` | VARCHAR(200) | NOT NULL | Requested event headline |
| `description` | TEXT | NULL | Proposal description |
| `category_id` | INT | NULL, FK → `Categories(category_id)` (`ON DELETE SET NULL`) | Optional category |
| `city` | VARCHAR(100) | NOT NULL | Requested city |
| `preferred_location` | VARCHAR(255) | NULL | Desired area or venue |
| `preferred_date` | DATE | NULL | Desired date (`YYYY-MM-DD`) |
| `status` | ENUM | NULL, Default: `'Open'` | `'Open'`, `'Considering'`, `'Planning'`, `'Fulfilled'`, `'Not Possible'` |
| `linked_event_id` | INT | NULL, FK → `Events(event_id)` (`ON DELETE SET NULL`) | Event fulfilling this demand |
| `created_at` | DATETIME | NOT NULL | Creation timestamp |
| `updated_at` | DATETIME | NOT NULL | Update timestamp |

### `DemandSupporters` (`Model: DemandSupporter`)
Community upvotes supporting an event demand (`created_at` only).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `supporter_id` | INT | PK, Auto Increment | Primary key |
| `demand_id` | INT | NOT NULL, FK → `EventDemands(demand_id)` (`ON DELETE CASCADE`) | Supported demand |
| `user_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Supporting user |
| `created_at` | DATETIME | NOT NULL | Vote timestamp |
| *Composite* | UNIQUE | `UNIQUE(demand_id, user_id)` | One upvote per user per demand |

### `DemandResponses` (`Model: DemandResponse`)
Organizer responses and fulfillment links for event demands (`created_at`, `updated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `response_id` | INT | PK, Auto Increment | Primary key |
| `demand_id` | INT | NOT NULL, FK → `EventDemands(demand_id)` (`ON DELETE CASCADE`) | Target demand |
| `organizer_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Responding organizer |
| `status` | ENUM | NULL, Default: `'Considering'` | `'Considering'`, `'Planning'`, `'Fulfilled'`, `'Not Possible'` |
| `response_message` | TEXT | NULL | Organizer note |
| `linked_event_id` | INT | NULL, FK → `Events(event_id)` (`ON DELETE SET NULL`) | Linked created event |
| `created_at` | DATETIME | NOT NULL | Creation timestamp |
| `updated_at` | DATETIME | NOT NULL | Update timestamp |

---

## 6. Notifications & Feedback

### `Notifications` (`Model: Notification`)
In-app notification feed for users (`created_at` only).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `notification_id` | INT | PK, Auto Increment | Primary key |
| `user_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Recipient user |
| `notification_type` | VARCHAR(80) | NOT NULL | Event/booking/demand/admin broadcast type |
| `title` | VARCHAR(200) | NOT NULL | Notification headline |
| `message` | TEXT | NOT NULL | Notification body |
| `related_event_id` | INT | NULL, FK → `Events(event_id)` (`ON DELETE SET NULL`) | Optional event link |
| `related_demand_id` | INT | NULL | Optional demand ID (no DB FK declared in model) |
| `is_read` | TINYINT(1) | NULL, Default: `0` | Read status flag |
| `created_at` | DATETIME | NOT NULL | Delivery timestamp |

### `NotificationDeliveries` (`Model: NotificationDelivery`)
Deduplication ledger for scheduled reminders (`timestamps: false`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `delivery_id` | INT | PK, Auto Increment | Primary key |
| `user_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Recipient user |
| `event_id` | INT | NOT NULL, FK → `Events(event_id)` (`ON DELETE CASCADE`) | Target event |
| `notification_type` | VARCHAR(80) | NOT NULL | Reminder category |
| `reminder_offset` | VARCHAR(50) | NULL | Offset label (e.g., `2d`, `1d`, `2h`) |
| `scheduled_for` | DATETIME | NOT NULL | Target trigger timestamp |
| `delivered_at` | DATETIME | NULL | Actual delivery timestamp |
| `status` | ENUM | NULL, Default: `'Pending'` | `'Pending'`, `'Delivered'`, `'Skipped'` |
| `deduplication_key` | VARCHAR(255) | NOT NULL, UNIQUE | `user_id:event_id:type:offset` |

### `EventReviews` (`Model: EventReview`)
Verified post-attendance ratings and moderation-aware reviews (`created_at`, `updated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `review_id` | INT | PK, Auto Increment | Primary key |
| `event_id` | INT | NOT NULL, FK → `Events(event_id)` (`ON DELETE CASCADE`) | Reviewed event |
| `user_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Reviewing attendee |
| `rating` | TINYINT | NOT NULL | Rating (`1`–`5`, validated in model) |
| `comment` | TEXT | NULL | Review comment |
| `status` | ENUM | NOT NULL, Default: `'approved'` | `'approved'`, `'flagged'`, `'hidden'` |
| `created_at` | DATETIME | NOT NULL | Creation timestamp |
| `updated_at` | DATETIME | NOT NULL | Update timestamp |
| *Composite* | UNIQUE | `UNIQUE(event_id, user_id)` | One review per attendee per event |

---

## 7. Governance, Safety, RBAC & Platform Settings

### `Reports` (`Model: Report`)
Community safety and content moderation reports (`created_at`, `updated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `report_id` | INT | PK, Auto Increment | Primary key |
| `reporter_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Reporting user |
| `target_type` | ENUM | NOT NULL | `'event'`, `'organizer'`, `'user'`, `'review'`, `'demand'` |
| `target_id` | INT | NOT NULL | Polymorphic entity primary key |
| `reason` | VARCHAR(100) | NOT NULL | Report reason |
| `description` | TEXT | NULL | Detailed description |
| `status` | ENUM | NOT NULL, Default: `'pending'` | `'pending'`, `'reviewed'`, `'resolved'`, `'dismissed'` |
| `reviewed_by` | INT | NULL, FK → `Users(user_id)` (`ON DELETE SET NULL`) | Reviewing administrator |
| `reviewed_at` | DATETIME | NULL | Review timestamp |
| `created_at` | DATETIME | NOT NULL | Submission timestamp |
| `updated_at` | DATETIME | NOT NULL | Update timestamp |

### `EventModeration` (`Model: EventModeration`)
Administrative event moderation action log (`created_at` only).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `moderation_id` | INT | PK, Auto Increment | Primary key |
| `event_id` | INT | NOT NULL, FK → `Events(event_id)` (`ON DELETE CASCADE`) | Moderated event |
| `admin_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE RESTRICT` in `sync` / `CASCADE` in migration `001`) | Acting administrator |
| `action` | ENUM | NOT NULL | `'hide'`, `'restore'`, `'flag'` |
| `reason` | TEXT | NOT NULL | Justification |
| `created_at` | DATETIME | NOT NULL | Action timestamp |

### `AdminAuditLogs` (`Model: AdminAuditLog`)
Immutable governance action audit log (`created_at` only).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `audit_id` | INT | PK, Auto Increment | Primary key |
| `admin_id` | INT | NOT NULL, FK → `Users(user_id)` (`ON DELETE CASCADE`) | Acting administrator |
| `action` | VARCHAR(100) | NOT NULL | Action identifier (e.g., `USER_CREATED`) |
| `target_type` | VARCHAR(50) | NOT NULL | Target entity type (e.g., `User`, `Event`, `Database`) |
| `target_id` | INT | NOT NULL | Integer entity ID (`0` for platform/DB maintenance actions) |
| `reason` | TEXT | NULL | Administrative justification |
| `metadata_json` | JSON | NULL | Structured context snapshot |
| `ip_address` | VARCHAR(45) | NULL | Request IP address |
| `created_at` | DATETIME | NOT NULL | Audit timestamp |

### `PlatformSettings` (`Model: PlatformSetting`)
Dynamic platform commission, payout mode, and moderation policy key-value store (`created_at`, `updated_at`).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `setting_id` | INT | PK, Auto Increment | Primary key |
| `setting_key` | VARCHAR(100) | NOT NULL, UNIQUE | Setting identifier |
| `setting_value` | TEXT | NOT NULL | Configured setting value |
| `category` | VARCHAR(50) | NOT NULL, Default: `'system'` | Setting group (`finance`, `moderation`, `policy`, `system`) |
| `description` | VARCHAR(255) | NULL | Human-readable explanation |
| `updated_by` | INT | NULL, FK → `Users(user_id)` (`ON DELETE SET NULL`) | Last modifying administrator |
| `created_at` | DATETIME | NOT NULL | Creation timestamp |
| `updated_at` | DATETIME | NOT NULL | Last update timestamp |

### `AdminRolePermissions` (`Model: AdminRolePermission`)
Granular RBAC permission matrix mapped by `adminPermissionMiddleware.js` (`created_at` only).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `permission_id` | INT | PK, Auto Increment | Primary key |
| `role_name` | ENUM | NOT NULL | `'Super Admin'`, `'Event Moderator'`, `'Support Admin'`, `'Finance Admin'` |
| `permission_key` | VARCHAR(100) | NOT NULL | Permission key (e.g., `users:read`, `events:moderate`, `*`) |
| `description` | VARCHAR(255) | NULL | Permission description |
| `created_at` | DATETIME | NOT NULL | Creation timestamp |
| *Composite* | UNIQUE | `UNIQUE(role_name, permission_key)` | Prevents duplicate role/permission entries |
