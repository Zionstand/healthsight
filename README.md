# HealthSight - Primary Health Care Dashboard

HealthSight is a comprehensive Primary Health Care (PHC) Assessment and Quality Improvement platform built with Next.js, React, and TypeScript.

## 🚀 Quick Start

```bash
# Install dependencies
yarn install

# Start development server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📍 Available Routes

### Main Application Routes

| Route | Description | Features |
|-------|-------------|----------|
| **`/`** | **Health Dashboard** | Main dashboard with health metrics, director assessment mode, PHC overview |
| **`/assessments`** | **PHC Assessment Workflow** | Complete assessment workflow with location selection and multi-section forms |
| **`/quality-improvement`** | **SafeCare Quality Improvement** | Quality improvement assessments for PHC facilities |
| **`/api-test`** | **API Connection Test** | Test connectivity to Nest.js backend API |

### Route Details

#### 1. `/` - Health Dashboard
- User welcome section with role display
- Director Assessment Mode card (role-based visibility)
- SafeCare Quality Improvement card (role-based visibility)
- Health metrics (PHC statistics, patients, assessments)
- District overview table / Upcoming appointments

#### 2. `/assessments` - Assessment Workflow
- **Step 1**: Location Selection
  - District → LGA → PHC hierarchical selection
  - Quarter and year selection
- **Step 2**: Multi-section Assessment Form
  - Section-based navigation (Immunization, Infrastructure, Pharmacy, HR)
  - Yes/No and text question types
  - Progress tracking and validation

#### 3. `/quality-improvement` - SafeCare
- SafeCare assessment introduction
- Recent quality assessments table with scores
- Assessment history tracking

#### 4. `/api-test` - API Testing
- Test Districts API endpoint
- Test Assessments API endpoint
- Test Auth API endpoint
- View connection status indicators

---

## 🗂️ Project Structure

```
healthsight/
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── (admin)/                # Admin route group
│   │   │   ├── page.tsx           # / → Dashboard
│   │   │   ├── assessments/       # /assessments
│   │   │   ├── quality-improvement/ # /quality-improvement
│   │   │   └── api-test/          # /api-test
│   │   └── layout.tsx             # Root layout with metadata
│   ├── components/
│   │   ├── health/                # Health-specific components
│   │   ├── assessment/            # Assessment workflow components
│   │   └── ui/                    # ShadCN UI components
│   ├── context/
│   │   ├── AuthContext.tsx        # Authentication state
│   │   ├── ThemeContext.tsx       # Dark/light theme
│   │   └── SidebarContext.tsx     # Sidebar state
│   ├── lib/
│   │   ├── api.ts                 # API client for NestJS backend
│   │   └── utils.ts               # Utility functions (cn)
│   ├── layout/
│   │   ├── AppSidebar.tsx         # Main sidebar navigation
│   │   └── AppHeader.tsx          # Top header
│   └── icons/                     # Icon components
└── public/                        # Static assets
```

---

## 🎨 Features

### ✅ Implemented Features

- **Health-Specific Dashboard** - Tailored for Primary Health Care management
- **Assessment Workflow** - Complete PHC assessment with location selection
- **Quality Improvement** - SafeCare assessment tracking
- **ShadCN UI Components** - Consistent, accessible UI component library
- **Dark/Light Theme** - Theme switcher with persistence
- **Responsive Design** - Mobile-friendly sidebar and layouts
- **Role-Based UI** - Different views for directors, users, and admins
- **API Client Ready** - Configured for NestJS backend integration
- **Authentication Context** - User authentication state management
- **TypeScript** - Full type safety throughout the application

### 🔧 Technical Stack

- **Framework**: Next.js 15.3 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS + ShadCN UI
- **Language**: TypeScript
- **State Management**: React Context API
- **Forms**: React Hooks
- **Icons**: Custom SVG components
- **Font**: Outfit (Google Fonts)

---

## 🧭 Navigation

The application includes a sidebar with the following sections:

**Health Care Menu**:
- Dashboard (/)
- Patients (placeholder)
- Appointments (placeholder)
- **Assessment** (/assessments) ✅
- **SafeCare** (/quality-improvement) ✅
- Tasks (placeholder)
- Reports (placeholder)
- Messages (placeholder)
- Settings (placeholder)

**System Menu**:
- User Profile
- Charts
- UI Elements
- Authentication

✅ = Fully implemented and functional

---

## 🔌 API Integration

### Backend Connection

The application is configured to connect to a NestJS backend API:

**API Base URL**: `http://localhost:3001/api` (configurable via `.env.local`)

### Environment Variables

Create a `.env.local` file:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# Application Configuration
NEXT_PUBLIC_APP_NAME=HealthSight
NEXT_PUBLIC_APP_VERSION=1.0.0
```

### API Endpoints Expected

The application expects these endpoints from the NestJS backend:

- `GET /api/locations/districts` - Get all districts
- `GET /api/locations/districts/:id/lgas` - Get LGAs by district
- `GET /api/locations/lgas/:id/phcs` - Get PHCs by LGA
- `GET /api/assessments` - Get assessment questions
- `POST /api/assessments/submit` - Submit assessment
- `GET /api/quality-improvement/safecare` - Get SafeCare assessments
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

See `src/lib/api.ts` for complete API client implementation.

---

## 👥 User Roles

The application supports role-based content:

- **Director**: Full access including director assessment mode and quality improvement
- **User**: Standard PHC user access
- **Admin**: Administrative access

### Development: Changing User Role

Edit `src/app/(admin)/page.tsx` (lines 21-24):

```tsx
const mockUser = {
  fullName: "Dr. Femi Adeyeye",
  role: "director", // Change to: "director", "user", or "admin"
};
```

---

## 🛠️ Development

### Available Scripts

```bash
# Start development server
yarn dev

# Build for production
yarn build

# Start production server
yarn start

# Type checking
yarn tsc --noEmit

# Linting
yarn lint
```

### Development Workflow

1. **Start the app**: `yarn dev`
2. **Start backend**: Run NestJS API at `http://localhost:3001`
3. **Test API**: Navigate to `/api-test` and click "Test All Endpoints"
4. **Develop**: Edit files in `src/` - hot reload enabled

---

## 📚 Documentation

Additional documentation files:

- `ROUTES_MAP.md` - Detailed route documentation
- `QUICK_START.md` - Quick start guide
- `HEALTH_MIGRATION_SUMMARY.md` - Laravel to React migration notes
- `SHADCN_INTEGRATION.md` - ShadCN UI integration guide
- `SHADCN_AUDIT_REPORT.md` - Component audit report
- `FIXES_APPLIED.md` - Recent fixes and improvements
- `HYDRATION_FIXES.md` - SSR hydration error fixes
- `BRANDING_CLEANUP.md` - Branding cleanup documentation

---

## 🎯 Next Steps

1. **Start NestJS Backend**
   ```bash
   cd /home/afolabi/workspace/healthsightapi
   # Start your NestJS server
   ```

2. **Test API Connection**
   - Navigate to `http://localhost:3000/api-test`
   - Click "Test All Endpoints"
   - Verify green checkmarks ✅

3. **Configure Authentication**
   - Update API endpoints in backend
   - Test login flow
   - Verify protected routes

4. **Implement Remaining Routes**
   - Patients management
   - Appointments scheduling
   - Reports generation
   - User settings

---

## 📄 License

This project is part of the HealthSight PHC Assessment System.

---

## 🤝 Contributing

This is a private health assessment platform. For questions or support, contact the development team.

---

**Built with ❤️ for Primary Health Care**
