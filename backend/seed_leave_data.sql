-- =======================================================
-- Seed: Standard Leave Types + Reset All Employee Balances
-- =======================================================

-- 1. Update leave types with standard office allocations
UPDATE leave_types SET days_allowed = 15 WHERE code = 'ANNUAL' OR name ILIKE '%annual%';
UPDATE leave_types SET days_allowed = 10 WHERE code = 'SICK'   OR name ILIKE '%sick%';
UPDATE leave_types SET days_allowed = 7  WHERE code = 'CASUAL' OR name ILIKE '%casual%';
UPDATE leave_types SET days_allowed = 6  WHERE code = 'COMP'   OR name ILIKE '%compensat%';
UPDATE leave_types SET days_allowed = 90 WHERE code = 'MATERNITY' OR name ILIKE '%maternity%';
UPDATE leave_types SET days_allowed = 15 WHERE code = 'PATERNITY' OR name ILIKE '%paternity%';

-- 2. Insert standard leave types if they don't exist yet
INSERT INTO leave_types (id, name, code, description, days_allowed, is_paid, is_active, created_at, updated_at)
VALUES
  (gen_random_uuid(), 'Annual Leave',   'ANNUAL',    'Yearly earned leave',          15,  true,  true, NOW(), NOW()),
  (gen_random_uuid(), 'Sick Leave',     'SICK',      'Medical / illness leave',      10,  true,  true, NOW(), NOW()),
  (gen_random_uuid(), 'Casual Leave',   'CASUAL',    'Short-notice personal leave',   7,  true,  true, NOW(), NOW()),
  (gen_random_uuid(), 'Maternity Leave','MATERNITY', 'Maternity leave for mothers',  90,  true,  true, NOW(), NOW()),
  (gen_random_uuid(), 'Paternity Leave','PATERNITY', 'Paternity leave for fathers',  15,  true,  true, NOW(), NOW())
ON CONFLICT (code) DO NOTHING;

-- 3. Reset ALL existing leave balances to the leave type's allowed days
UPDATE leave_balances lb
SET
  total_days     = lt.days_allowed,
  available_days = lt.days_allowed,
  used_days      = 0,
  pending_days   = 0
FROM leave_types lt
WHERE lb.leave_type_id = lt.id
  AND lb.year = EXTRACT(YEAR FROM NOW())::int;
