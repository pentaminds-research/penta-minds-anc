-- Run once on an existing database (fresh installs already have this in schema.sql).
ALTER TABLE chapters ADD COLUMN slug VARCHAR(60) NULL UNIQUE AFTER id, ADD COLUMN acronym VARCHAR(20) NULL AFTER slug;
CREATE TABLE IF NOT EXISTS notify_signups (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, full_name VARCHAR(120) NOT NULL, email VARCHAR(160) NOT NULL,
  institution VARCHAR(160) NULL, consent TINYINT(1) NOT NULL DEFAULT 0, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_notify_email (email)) ENGINE=InnoDB;
