# ProcuraX - SecureProcure UI Integration Complete

A modern, enterprise-grade procurement portal built by integrating SecureProcureLite UI design patterns into the existing ProcuraX React frontend with FastAPI backend.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (for frontend)
- Python 3.10+ (for backend)

### Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: **http://localhost:5174**

### Start the Backend
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```
Backend runs on: **http://127.0.0.1:8000**

## ✨ Features

### Core Procurement Workflow
- ✅ Vendor management with AI scoring
- ✅ Quote comparison and analysis
- ✅ Multi-level approval workflows
- ✅ Audit logs with compliance tracking
- ✅ Role-based access control (4 roles)
- ✅ Enterprise dashboard with KPIs

### UI/UX Enhancements
- ✅ Professional enterprise design
- ✅ Responsive mobile-first layout
- ✅ Dark mode support (CSS ready)
- ✅ Smooth animations and transitions
- ✅ Loading and error states
- ✅ Accessibility-first approach

### Technical Stack
**Frontend**:
- React 19 + Vite
- React Router 7
- TailwindCSS 4.3
- Axios for API calls
- Lucide React icons
- Framer Motion (optional animations)

**Backend**:
- FastAPI
- PostgreSQL/SQLite
- SQLAlchemy ORM
- JWT authentication
- Audit logging

## 📁 Project Structure

```
procuraX/
├── frontend/                 # React + Vite
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── layout/       # Sidebar, Navbar
│   │   │   ├── cards/        # StatCard, AlertCard
│   │   │   ├── badges/       # StatusBadge
│   │   │   └── common/       # Common components
│   │   ├── pages/            # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Vendors.jsx
│   │   │   ├── Quotes.jsx
│   │   │   ├── Approvals.jsx (new)
│   │   │   ├── Reports.jsx (new)
│   │   │   ├── AuditDashboard.jsx
│   │   │   └── Login.jsx
│   │   ├── layouts/          # Layout wrappers
│   │   ├── utils/            # Utilities (colors, formatters)
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/                  # FastAPI
│   └── app/
│       ├── main.py
│       ├── models/           # SQLAlchemy models
│       ├── routes/           # API endpoints
│       ├── services/         # Business logic
│       └── database.py
│
└── ui_template/              # Reference template (secure-procure-lite)
```

## 🔐 Authentication & Authorization

### Supported Roles
1. **Procurement Officer** - Full procurement suite
2. **Approver** - Approval workflows
3. **Auditor** - Audit logs & compliance
4. **Vendor** - Quote submission (base setup)

### Login Flow
```
Login Page → Backend Auth → JWT Token → Role-based Navigation
```

### Protected Routes
All dashboard routes require valid JWT token in localStorage:
- `/dashboard` - Protected
- `/vendors` - Protected
- `/quotes` - Protected
- `/approvals` - Protected
- `/reports` - Protected
- `/audit` - Protected

## 📊 Dashboard Highlights

### Dashboard
- 4-column KPI grid (Vendors, Rating, Spend, Risk)
- Best vendor recommendation with AI score
- Vendor portfolio management
- Add new vendors with validation

### Vendors
- Searchable vendor list
- Vendor KPIs (total, average rating, spend)
- Quick vendor add form
- Vendor cards with key metrics

### Quotes
- Side-by-side quote comparison table
- AI ranking and scoring
- Mobile-responsive card view
- Score calculation explained

### Approvals (New)
- Approval workflow dashboard
- Filter by approval status
- Approve/Reject functionality
- Status tracking

### Reports (New)
- Procurement analytics
- Compliance metrics
- Vendor performance by spend
- Success rate tracking

### Audit
- System activity logs
- Filter by action type
- Status indicators (success/error)
- Compliance summary

## 🎨 Design System

### Colors
- **Primary**: Blue (#3b82f6)
- **Success**: Green (#10b981)
- **Warning**: Yellow/Amber (#f59e0b)
- **Danger**: Red (#ef4444)
- **Neutral**: Slate/Gray (#64748b)

### Components
- **StatCard**: KPI display with border accent
- **AlertCard**: Warning/error messaging
- **StatusBadge**: Status indicators
- **Sidebar**: Navigation with role-based items
- **Navbar**: Top navigation with user menu

### Responsive Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🔌 API Integration

### Core Endpoints Used
```
POST   /login           - User authentication
POST   /register        - User registration
GET    /vendors         - Fetch all vendors
POST   /vendors         - Create new vendor
GET    /audit          - Fetch audit logs
GET    /quotes         - Fetch quotes
POST   /approvals      - Submit approval decision
```

### Request/Response Format
All endpoints use JSON:
```json
{
  "username": "user123",
  "password": "secure_password"
}
```

## 🧪 Building & Testing

### Build Frontend
```bash
cd frontend
npm run build          # Production build
npm run preview        # Preview production build
npm run lint           # Run ESLint
```

### Build Output
- **JavaScript**: 324 KB (minified)
- **CSS**: 35 KB (minified)
- **Build time**: ~250ms

### Development
```bash
npm run dev            # Start dev server with HMR
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Railway)
```bash
pip install -r requirements.txt
gunicorn app.main:app
```

### Environment Variables
**Backend (.env)**:
```
DATABASE_URL=postgresql://user:pass@localhost/procurax
JWT_SECRET=your-secret-key
API_HOST=0.0.0.0
API_PORT=8000
```

**Frontend (.env)**:
```
VITE_API_BASE_URL=http://127.0.0.1:8000
```

## 📈 Performance

### Frontend Metrics
- **Bundle Size**: ~360 KB total (JS + CSS)
- **Lighthouse Score**: ~90+ (depending on backend)
- **Time to Interactive**: < 2s (on modern devices)
- **Core Web Vitals**: Optimized

### Optimization Tips
- Lazy load pages with React.lazy()
- Use code splitting for large components
- Minify CSS with TailwindCSS JIT
- Compress images
- Enable gzip compression on server

## 🐛 Troubleshooting

### Frontend Issues
**Port already in use**:
```bash
# Kill process on port 5174
lsof -ti:5174 | xargs kill -9
npm run dev
```

**Build errors**:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Backend Issues
**Database connection**:
Check `DATABASE_URL` in environment variables

**CORS errors**:
Backend should have CORS middleware enabled:
```python
from fastapi.middleware.cors import CORSMiddleware
```

## 📝 API Documentation

### Example: Login
```bash
curl -X POST http://127.0.0.1:8000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user1","password":"pass123"}'
```

### Example: Fetch Vendors
```bash
curl -X GET http://127.0.0.1:8000/vendors \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/new-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/new-feature`
4. Submit pull request

## 📚 Documentation

- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [Architecture](ARCHITECTURE.md)
- [API Docs](API.md)

## 📄 License

© 2026 ProcuraX. All rights reserved.

## 🙋 Support

For issues, feature requests, or questions:
1. Check existing documentation
2. Review GitHub issues
3. Contact development team

---

**Status**: ✅ Production Ready
**Last Updated**: May 21, 2026
**Version**: 1.0.0
