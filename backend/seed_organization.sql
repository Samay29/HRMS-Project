-- Create Departments
INSERT INTO departments (id, name, code, description, head_id) VALUES 
('11111111-1111-1111-1111-111111111111', 'Executive Leadership', 'EXEC', 'Top-level management', 'de5f05b1-c9e7-4c06-ba0e-71460fdd3688')
ON CONFLICT DO NOTHING;

INSERT INTO departments (id, name, code, description, head_id) VALUES 
('22222222-2222-2222-2222-222222222222', 'Engineering', 'ENG', 'Product Development & Engineering', '81070362-7d47-4b12-b4d5-21cf950f4562')
ON CONFLICT DO NOTHING;

-- Create Positions
INSERT INTO positions (id, title, level, department_id) VALUES 
('33333333-3333-3333-3333-333333333333', 'Chief Executive Officer', 10, '11111111-1111-1111-1111-111111111111')
ON CONFLICT DO NOTHING;

INSERT INTO positions (id, title, level, department_id) VALUES 
('44444444-4444-4444-4444-444444444444', 'VP of Engineering', 8, '22222222-2222-2222-2222-222222222222')
ON CONFLICT DO NOTHING;

INSERT INTO positions (id, title, level, department_id) VALUES 
('55555555-5555-5555-5555-555555555555', 'Senior Software Engineer', 5, '22222222-2222-2222-2222-222222222222')
ON CONFLICT DO NOTHING;

-- Create Teams
INSERT INTO teams (id, name, department_id, lead_id) VALUES 
('66666666-6666-6666-6666-666666666666', 'Frontend Core', '22222222-2222-2222-2222-222222222222', 'a03752a7-8536-4269-81d6-0daf1b2dbaec')
ON CONFLICT DO NOTHING;

-- Assign to John Doe (CEO)
UPDATE employees 
SET department_id = '11111111-1111-1111-1111-111111111111',
    position_id = '33333333-3333-3333-3333-333333333333',
    manager_id = NULL
WHERE id = 'de5f05b1-c9e7-4c06-ba0e-71460fdd3688';

-- Assign to Jane Smith (VP of Eng)
UPDATE employees 
SET department_id = '22222222-2222-2222-2222-222222222222',
    position_id = '44444444-4444-4444-4444-444444444444',
    manager_id = 'de5f05b1-c9e7-4c06-ba0e-71460fdd3688'
WHERE id = '81070362-7d47-4b12-b4d5-21cf950f4562';

-- Assign to Bob Johnson (Sr. Software Engineer)
UPDATE employees 
SET department_id = '22222222-2222-2222-2222-222222222222',
    position_id = '55555555-5555-5555-5555-555555555555',
    team_id = '66666666-6666-6666-6666-666666666666',
    manager_id = '81070362-7d47-4b12-b4d5-21cf950f4562'
WHERE id = 'a03752a7-8536-4269-81d6-0daf1b2dbaec';
