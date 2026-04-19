CREATE TABLE IF NOT EXISTS departments (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  name character varying(255) NOT NULL UNIQUE,
  code character varying(255) NOT NULL UNIQUE,
  description text,
  head_id uuid,
  created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS positions (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  title character varying(255) NOT NULL,
  level integer DEFAULT 1 NOT NULL,
  department_id uuid,
  created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp DEFAULT now() NOT NULL,
  CONSTRAINT fk_positions_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS teams (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  name character varying(255) NOT NULL,
  department_id uuid NOT NULL,
  lead_id uuid,
  created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp DEFAULT now() NOT NULL,
  CONSTRAINT fk_teams_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE CASCADE
);

ALTER TABLE employees ADD COLUMN IF NOT EXISTS department_id uuid;
ALTER TABLE employees ADD COLUMN IF NOT EXISTS team_id uuid;
ALTER TABLE employees ADD COLUMN IF NOT EXISTS position_id uuid;
ALTER TABLE employees ADD COLUMN IF NOT EXISTS manager_id uuid;

ALTER TABLE employees ADD CONSTRAINT fk_employees_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL;
ALTER TABLE employees ADD CONSTRAINT fk_employees_team FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE SET NULL;
ALTER TABLE employees ADD CONSTRAINT fk_employees_position FOREIGN KEY (position_id) REFERENCES positions(id) ON DELETE SET NULL;
ALTER TABLE employees ADD CONSTRAINT fk_employees_manager FOREIGN KEY (manager_id) REFERENCES employees(id) ON DELETE SET NULL;

ALTER TABLE departments ADD CONSTRAINT fk_departments_head FOREIGN KEY (head_id) REFERENCES employees(id) ON DELETE SET NULL;
ALTER TABLE teams ADD CONSTRAINT fk_teams_lead FOREIGN KEY (lead_id) REFERENCES employees(id) ON DELETE SET NULL;
