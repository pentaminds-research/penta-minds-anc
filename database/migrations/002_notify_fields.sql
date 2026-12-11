-- Run once on an existing database (fresh installs already have these columns in schema.sql).
ALTER TABLE notify_signups
  ADD COLUMN applicant_type    VARCHAR(40) NULL AFTER institution,
  ADD COLUMN division_interest VARCHAR(80) NULL AFTER applicant_type;
