/*
# Saynes-Soriano Dental Clinic — Full Schema

## Summary
Creates the complete database schema for the dental clinic web application.
All tables use RLS; public visitors can read services/gallery and submit appointments/contacts;
authenticated admin users have full CRUD access.

## New Tables

### services
- id: uuid primary key
- name: text — service name (e.g. "Teeth Whitening")
- description: text — detailed description
- price_range: text — e.g. "₱1,500 – ₱3,000"
- duration: text — e.g. "60 minutes"
- category: text — grouping label (e.g. "Cosmetic", "Restorative")
- is_active: boolean — controls public visibility
- sort_order: integer — display ordering
- created_at: timestamptz

### patients
- id: uuid primary key
- full_name: text
- email: text
- phone: text
- address: text
- date_of_birth: date
- notes: text
- created_at: timestamptz

### appointments
- id: uuid primary key
- patient_name: text
- email: text
- phone: text
- service_id: uuid FK → services
- service_name: text — denormalized for display
- preferred_date: date
- preferred_time: text
- notes: text
- status: text — pending | confirmed | completed | cancelled
- created_at: timestamptz

### contact_submissions
- id: uuid primary key
- name: text
- email: text
- phone: text
- message: text
- is_read: boolean
- created_at: timestamptz

### gallery_items
- id: uuid primary key
- title: text
- description: text
- image_url: text
- category: text
- sort_order: integer
- created_at: timestamptz

## Security
- RLS enabled on all tables.
- Anon can INSERT appointments and contact_submissions, SELECT services and gallery_items.
- Authenticated users (admin) have full CRUD on everything.
*/

-- SERVICES
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  price_range text NOT NULL DEFAULT '',
  duration text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'General',
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_services" ON services;
CREATE POLICY "public_select_services" ON services FOR SELECT TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_select_services" ON services;
CREATE POLICY "admin_select_services" ON services FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_services" ON services;
CREATE POLICY "admin_insert_services" ON services FOR INSERT TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_services" ON services;
CREATE POLICY "admin_update_services" ON services FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_services" ON services;
CREATE POLICY "admin_delete_services" ON services FOR DELETE TO authenticated USING (true);

-- PATIENTS
CREATE TABLE IF NOT EXISTS patients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  address text NOT NULL DEFAULT '',
  date_of_birth date,
  notes text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE patients ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_select_patients" ON patients;
CREATE POLICY "admin_select_patients" ON patients FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_patients" ON patients;
CREATE POLICY "admin_insert_patients" ON patients FOR INSERT TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_patients" ON patients;
CREATE POLICY "admin_update_patients" ON patients FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_patients" ON patients;
CREATE POLICY "admin_delete_patients" ON patients FOR DELETE TO authenticated USING (true);

-- APPOINTMENTS
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name text NOT NULL,
  email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  service_id uuid REFERENCES services(id) ON DELETE SET NULL,
  service_name text NOT NULL DEFAULT '',
  preferred_date date NOT NULL,
  preferred_time text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','completed','cancelled')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_appointments" ON appointments;
CREATE POLICY "anon_insert_appointments" ON appointments FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_select_appointments" ON appointments;
CREATE POLICY "admin_select_appointments" ON appointments FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_appointments" ON appointments;
CREATE POLICY "admin_update_appointments" ON appointments FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_appointments" ON appointments;
CREATE POLICY "admin_delete_appointments" ON appointments FOR DELETE TO authenticated USING (true);

-- CONTACT SUBMISSIONS
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  message text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_submissions;
CREATE POLICY "anon_insert_contact" ON contact_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_select_contact" ON contact_submissions;
CREATE POLICY "admin_select_contact" ON contact_submissions FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_contact" ON contact_submissions;
CREATE POLICY "admin_update_contact" ON contact_submissions FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_contact" ON contact_submissions;
CREATE POLICY "admin_delete_contact" ON contact_submissions FOR DELETE TO authenticated USING (true);

-- GALLERY ITEMS
CREATE TABLE IF NOT EXISTS gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL,
  category text NOT NULL DEFAULT 'Before & After',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_gallery" ON gallery_items;
CREATE POLICY "public_select_gallery" ON gallery_items FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_gallery" ON gallery_items;
CREATE POLICY "admin_insert_gallery" ON gallery_items FOR INSERT TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_gallery" ON gallery_items;
CREATE POLICY "admin_update_gallery" ON gallery_items FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_gallery" ON gallery_items;
CREATE POLICY "admin_delete_gallery" ON gallery_items FOR DELETE TO authenticated USING (true);

-- SEED SERVICES
INSERT INTO services (name, description, price_range, duration, category, sort_order) VALUES
('Teeth Whitening', 'Professional in-clinic teeth whitening using advanced bleaching agents for a brighter, radiant smile. Safe, effective, and long-lasting results.', '₱1,500 – ₱3,000', '60–90 minutes', 'Cosmetic', 1),
('Dental Cleaning (Prophylaxis)', 'Thorough removal of plaque, tartar, and stains to keep your gums healthy and your smile sparkling.', '₱500 – ₱1,200', '30–60 minutes', 'Preventive', 2),
('Tooth Extraction', 'Gentle and precise extraction of damaged, decayed, or impacted teeth with minimal discomfort.', '₱300 – ₱2,500', '30–60 minutes', 'Oral Surgery', 3),
('Dental Fillings (Composite)', 'Tooth-colored composite resin fillings that restore cavities while blending seamlessly with your natural teeth.', '₱500 – ₱1,500', '30–60 minutes', 'Restorative', 4),
('Orthodontic Braces', 'Traditional metal or ceramic braces to align your teeth and improve your bite for a confident, straight smile.', '₱25,000 – ₱60,000', 'Ongoing (18–24 months)', 'Orthodontics', 5),
('Dental Veneers', 'Ultra-thin porcelain shells bonded to the front of your teeth to correct discoloration, chips, or irregular shapes.', '₱8,000 – ₱15,000 per tooth', '2 visits', 'Cosmetic', 6),
('Root Canal Treatment', 'Advanced endodontic therapy to save infected or severely damaged teeth, relieving pain and restoring function.', '₱4,000 – ₱8,000', '60–90 minutes per visit', 'Restorative', 7),
('Dental Crown', 'Custom-crafted crowns that cap and protect weakened or broken teeth, restoring their shape and strength.', '₱4,500 – ₱12,000', '2 visits', 'Restorative', 8),
('Dentures', 'Complete or partial removable dentures crafted for comfort and natural appearance to restore your smile.', '₱8,000 – ₱25,000', '3–5 visits', 'Prosthetics', 9),
('Oral Examination & Consultation', 'Comprehensive dental check-up including X-rays, oral health assessment, and personalized treatment planning.', '₱200 – ₱500', '30 minutes', 'Preventive', 10)
ON CONFLICT DO NOTHING;