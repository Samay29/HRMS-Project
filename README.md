# HRMS - Human Resource Management System

A comprehensive web-based HRMS with Leave Management System built with NestJS, Angular, and PostgreSQL.

## 📋 Project Overview

This HRMS system digitizes and automates core HR operations including:
- Employee lifecycle management (PIM)
- Leave management system
- Organization & job structure configuration
- Entitlements & holiday management
- HR reporting & dashboards
- Role-based access control (Admin, HR, Manager, Employee)

## 🏗️ Architecture

### Technology Stack
- **Backend**: Node.js with NestJS Framework
- **Frontend**: Angular (Responsive PWA)
- **Database**: PostgreSQL
- **Authentication**: JWT-based
- **API**: RESTful APIs

### Key Features
- ✅ Role-based Access Control (RBAC)
- ✅ Comprehensive Employee Information Management
- ✅ Advanced Leave Management System
- ✅ Real-time Dashboards & Reports
- ✅ Audit Logging
- ✅ Progressive Web App (PWA)
- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Bulk Data Import
- ✅ Document Attachments

## 📁 Project Structure

```
hrms-project/
├── backend/                 # NestJS Backend
│   ├── src/
│   │   ├── modules/        # Feature modules
│   │   ├── common/         # Shared utilities
│   │   ├── config/         # Configuration
│   │   └── main.ts         # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/               # Angular Frontend
│   ├── src/
│   │   ├── app/           # Application modules
│   │   ├── assets/        # Static assets
│   │   ├── environments/  # Environment configs
│   │   └── styles/        # Global styles
│   ├── package.json
│   └── angular.json
│
├── database/              # Database scripts
│   ├── schema/           # Database schema
│   ├── migrations/       # Migration scripts
│   └── seeds/            # Seed data
│
└── docs/                 # Documentation
    ├── API.md            # API documentation
    ├── DEPLOYMENT.md     # Deployment guide
    └── USER_GUIDE.md     # User manual
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn
- Angular CLI

### Installation

#### 1. Clone the repository
```bash
git clone <repository-url>
cd hrms-project
```

#### 2. Database Setup
```bash
# Create PostgreSQL database
createdb hrms_db

# Run migrations
cd database
psql -U postgres -d hrms_db -f schema/complete_schema.sql
psql -U postgres -d hrms_db -f seeds/initial_data.sql
```

#### 3. Backend Setup
```bash
cd backend
npm install

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Run backend
npm run start:dev
```

Backend will run on http://localhost:3000

#### 4. Frontend Setup
```bash
cd frontend
npm install

# Run frontend
ng serve
```

Frontend will run on http://localhost:4200

## 🔐 Default Credentials

After seeding the database, you can login with:

**Admin User:**
- Username: `admin`
- Password: `Admin@123`

**HR User:**
- Username: `hr_user`
- Password: `HR@123`

**Manager:**
- Username: `manager`
- Password: `Manager@123`

**Employee:**
- Username: `employee`
- Password: `Employee@123`

## 📊 Modules

### 1. Authentication & Authorization
- Secure JWT-based authentication
- Role-based access control (RBAC)
- Password encryption

### 2. User Management
- Create and manage system users
- Assign roles (Admin, HR, Manager, Employee)
- Activate/deactivate accounts

### 3. Organization Configuration
- Job Titles, Pay Grades, Employment Status
- Job Categories, Work Shifts
- Locations management
- Qualification Masters (Skills, Education, Licenses, Languages)
- Nationality Master
- Reporting Methods, Termination Reasons

### 4. PIM (Personnel Information Management)
- Employee master data
- Personal details, contact information
- Emergency contacts, dependents
- Immigration documents
- Job details, salary components
- Reporting structure (supervisors/subordinates)
- Qualifications (education, skills, licenses, languages, work experience)
- Memberships
- Termination records
- Document attachments

### 5. Leave Configuration
- Leave periods (annual cycles)
- Leave types (CL, PL, SL, etc.)
- Work week configuration
- Holiday calendar (location-based)

### 6. Leave Entitlements
- Assign leave balances to employees
- View employee entitlements
- Employee self-service entitlement view
- Audit trail for entitlement changes

### 7. Leave Application & Approval
- Employee leave application
- Leave history tracking
- Manager/HR approval workflow
- Leave assignment by HR
- Email notifications
- Complete audit trail

### 8. Reports & Dashboards
- Role-specific dashboards (Admin/HR, Manager, Employee)
- Leave entitlement & usage reports
- Pending approvals tracking
- Export to Excel
- Real-time KPIs

### 9. Data Import
- Bulk employee data import via Excel
- Validation and error reporting
- Template-based upload

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
NODE_ENV=development
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=hrms_db

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRATION=24h

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_email_password
```

**Frontend (environment.ts)**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  appName: 'HRMS'
};
```

## 📱 PWA Features

The frontend is built as a Progressive Web App (PWA) with:
- Offline capability
- Add to home screen
- Full-screen mode
- Cross-platform (Android/iOS)
- Service worker for caching

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test          # Unit tests
npm run test:e2e      # E2E tests
npm run test:cov      # Coverage
```

### Frontend Tests
```bash
cd frontend
ng test              # Unit tests
ng e2e               # E2E tests
```

## 🚀 Deployment

### Production Build

**Backend:**
```bash
cd backend
npm run build
npm run start:prod
```

**Frontend:**
```bash
cd frontend
ng build --configuration production
```

### Docker Deployment
```bash
docker-compose up -d
```

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed deployment instructions.

## 📖 API Documentation

API documentation is available at:
- Swagger UI: http://localhost:3000/api/docs
- See [API.md](docs/API.md) for detailed endpoint documentation

## 🛡️ Security Features

- Password encryption (bcrypt)
- JWT token authentication
- HTTPS enforcement
- RBAC at API and UI levels
- SQL injection prevention
- XSS protection
- CSRF protection
- Audit logging

## 📊 Database Schema

The database includes the following main tables:
- users, roles, user_roles
- employees, employee_personal_details, employee_contacts
- employee_job_details, employee_qualifications
- leave_types, leave_periods, leave_entitlements
- leave_applications, leave_approvals
- holidays, work_weeks
- organizations, locations, job_titles, pay_grades
- audit_logs

See [database/schema/complete_schema.sql](database/schema/complete_schema.sql) for complete schema.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and queries:
- Email: support@hrms.com
- Documentation: See [docs/](docs/) folder
- Issue Tracker: GitHub Issues

## 🗺️ Roadmap

Future enhancements (as per SRS):
- Attendance Management
- Payroll Integration
- Biometric Integration
- Advanced Analytics
- Mobile Native Apps
- Performance Management
- Recruitment Module

## ✅ Compliance

- IEEE 830 / ISO/IEC/IEEE 29148 SRS Standard
- ACID compliance for critical transactions
- Audit trail for all critical operations
- Data backup and recovery support

## 👥 Team

Developed by: [Your Team Name]
Version: 1.0
Last Updated: January 2026
