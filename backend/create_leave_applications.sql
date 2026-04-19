CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS leave_applications (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  employee_id uuid NOT NULL,
  leave_type_id uuid NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  number_of_days numeric(5,2) NOT NULL,
  reason text NOT NULL,
  status character varying(255) DEFAULT 'Pending' NOT NULL,
  approved_by character varying(255),
  approved_at timestamp,
  rejection_reason text,
  created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp DEFAULT now() NOT NULL,
  CONSTRAINT fk_employee FOREIGN KEY (employee_id) REFERENCES employees(id),
  CONSTRAINT fk_leave_type FOREIGN KEY (leave_type_id) REFERENCES leave_types(id)
);
