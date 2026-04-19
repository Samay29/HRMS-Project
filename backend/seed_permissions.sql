-- =====================================================
-- Seed: Permissions & Role-Permission mapping
-- Run AFTER roles are seeded (roles must exist)
-- =====================================================

-- Insert default permissions
INSERT INTO permissions (id, code, description, created_at)
VALUES
  (gen_random_uuid(), 'READ_EMPLOYEE',   'View employee records',       NOW()),
  (gen_random_uuid(), 'WRITE_EMPLOYEE',  'Create/update employees',     NOW()),
  (gen_random_uuid(), 'DELETE_EMPLOYEE', 'Delete employee records',     NOW()),
  (gen_random_uuid(), 'READ_LEAVE',      'View leave requests',         NOW()),
  (gen_random_uuid(), 'APPROVE_LEAVE',   'Approve or reject leaves',    NOW()),
  (gen_random_uuid(), 'MANAGE_USERS',    'Manage user accounts',        NOW()),
  (gen_random_uuid(), 'ASSIGN_ROLES',    'Assign roles to users',       NOW()),
  (gen_random_uuid(), 'VIEW_AUDIT_LOGS', 'View system activity logs',   NOW()),
  (gen_random_uuid(), 'VIEW_REPORTS',    'Access reports & analytics',  NOW())
ON CONFLICT (code) DO NOTHING;


-- Assign ALL permissions to Admin role
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r, permissions p
WHERE r.code = 'ADMIN'
ON CONFLICT DO NOTHING;

-- Assign HR permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r, permissions p
WHERE r.code = 'HR'
  AND p.code IN ('READ_EMPLOYEE','WRITE_EMPLOYEE','READ_LEAVE','APPROVE_LEAVE','VIEW_REPORTS')
ON CONFLICT DO NOTHING;

-- Assign Manager permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r, permissions p
WHERE r.code = 'MANAGER'
  AND p.code IN ('READ_EMPLOYEE','READ_LEAVE','APPROVE_LEAVE')
ON CONFLICT DO NOTHING;

-- Assign Employee permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r, permissions p
WHERE r.code = 'EMPLOYEE'
  AND p.code IN ('READ_EMPLOYEE','READ_LEAVE')
ON CONFLICT DO NOTHING;
