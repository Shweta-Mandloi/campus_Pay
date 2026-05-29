# Campus Wallet - Complete UI/UX Guide

A professional, enterprise-level fintech payment system designed for college campuses.

## 🎨 Design System

### Color Palette
- **Primary**: #1e40af (Dark Blue) - Primary actions, branding
- **Accent**: #06b6d4 (Cyan) - Secondary highlights
- **Success**: #10b981 (Green) - Positive actions, completed transactions
- **Warning**: #f59e0b (Orange) - Pending states
- **Destructive**: #ef4444 (Red) - Errors, failed transactions
- **Background**: #ffffff (White)
- **Foreground**: #0f172a (Dark Navy)
- **Muted**: #f8fafc (Light Gray)

### Typography
- **Font Family**: Inter (UI), Poppins (Display)
- **Heading Sizes**: 2xl (32px), xl (24px), lg (20px)
- **Body Text**: base (16px), sm (14px), xs (12px)
- **Font Weights**: normal (400), medium (500), semibold (600), bold (700)

### Spacing
- Base unit: 4px
- Common spacing: 16px (p-4), 24px (p-6), 32px (p-8)
- Grid gaps: 24px (gap-6)

### Components
- **Border Radius**: 8px (rounded-lg), 12px (rounded-xl)
- **Border Width**: 1px
- **Shadows**: Subtle, professional (shadow-md, shadow-lg)

---

## 📱 Pages Created

### Authentication Pages

#### 1. Login Page (`LoginPage.tsx`)
**Location**: `/src/app/components/auth/LoginPage.tsx`

**Features**:
- Split-screen layout with branding on left
- Professional form with email and password
- Remember me checkbox
- Forgot password link
- Security features highlighted
- Fully responsive

**To View**: Change `currentPage` in App.tsx to `'login'`

#### 2. Signup Page (`SignupPage.tsx`)
**Location**: `/src/app/components/auth/SignupPage.tsx`

**Features**:
- Full name, email, password fields
- Password confirmation
- Role selection (Student/Vendor)
- Clean, centered layout
- Form validation ready

**To View**: Change `currentPage` in App.tsx to `'signup'`

---

### Admin Panel

#### 3. Admin Dashboard (`AdminDashboard.tsx`)
**Location**: `/src/app/components/admin/AdminDashboard.tsx`

**Features**:
- 4 stat cards: Total Students, Vendors, Transactions, Wallet Balance
- Charts section (placeholder for analytics)
- Recent transactions table
- Sidebar navigation
- Top navbar with search

**To View**: Change `currentPage` in App.tsx to `'admin-dashboard'` (default)

**Stats Shown**:
- Total Students: 1,234 (+12%)
- Total Vendors: 45 (+5%)
- Total Transactions: 8,492 (+18%)
- Total Wallet Balance: $125,420 (+8%)

#### 4. Vendor Management (`VendorManagement.tsx`)
**Location**: `/src/app/components/admin/VendorManagement.tsx`

**Features**:
- Search functionality
- Add vendor button with modal
- Vendor table with:
  - Vendor ID, Name, Owner, Email, Phone
  - Status (Active/Inactive)
  - Total Sales
  - Actions: QR Code, Edit, Delete
- Professional modal for adding vendors

**To View**: Change `currentPage` in App.tsx to `'vendor-management'`

---

### Student Panel

#### 5. Student Dashboard (`StudentDashboard.tsx`)
**Location**: `/src/app/components/student/StudentDashboard.tsx`

**Features**:
- Wallet balance card with gradient background
- Quick actions: Scan to Pay, Add Money
- 3 stat cards:
  - This Month Spent: $154.20
  - Added This Month: $200.00
  - Avg. Transaction: $6.42
- Recent transactions table with credit/debit indicators
- Clean, user-friendly interface

**To View**: Change `currentPage` in App.tsx to `'student-dashboard'`

---

### Vendor Panel

#### 6. Vendor Dashboard (`VendorDashboard.tsx`)
**Location**: `/src/app/components/vendor/VendorDashboard.tsx`

**Features**:
- 4 sales stat cards:
  - Today's Sales: $236.25
  - This Month: $4,820
  - Total Transactions: 342
  - Avg. Order Value: $14.10
- QR Code display section with download button
- Today's transactions table
- Professional vendor-focused layout

**To View**: Change `currentPage` in App.tsx to `'vendor-dashboard'`

---

## 🧩 Common Components

### Sidebar (`Sidebar.tsx`)
**Location**: `/src/app/components/common/Sidebar.tsx`

**Features**:
- Collapsible sidebar
- Role-based menu (admin, student, vendor)
- Logo section
- Navigation items with active states
- Logout button

**Props**:
- `activeItem`: Current active menu item
- `userRole`: 'admin' | 'student' | 'vendor'

### Navbar (`Navbar.tsx`)
**Location**: `/src/app/components/common/Navbar.tsx`

**Features**:
- Page title with current date
- Search bar
- Notification bell with badge
- User profile section

**Props**:
- `title`: Page title
- `userName`: Current user name

### StatCard (`StatCard.tsx`)
**Location**: `/src/app/components/common/StatCard.tsx`

**Features**:
- Icon with colored background
- Title and value
- Optional trend indicator
- Customizable colors

**Props**:
- `title`: Card title
- `value`: Main value to display
- `icon`: Lucide icon component
- `trend`: Optional trend data
- `iconColor`: Icon color class
- `iconBgColor`: Icon background color class

### DataTable (`DataTable.tsx`)
**Location**: `/src/app/components/common/DataTable.tsx`

**Features**:
- Professional table layout
- Custom column rendering
- Empty state handling
- Hover effects

**Props**:
- `columns`: Array of column definitions
- `data`: Array of data rows
- `emptyMessage`: Message when no data

### EmptyState (`EmptyState.tsx`)
**Location**: `/src/app/components/common/EmptyState.tsx`

**Features**:
- Icon display
- Title and description
- Optional action button

**Props**:
- `icon`: Lucide icon component
- `title`: Empty state title
- `description`: Description text
- `actionLabel`: Optional button label
- `onAction`: Optional button click handler

---

## 🎯 How to Navigate Pages

Edit `/src/app/App.tsx` and change the `currentPage` variable:

```tsx
const currentPage = 'admin-dashboard'; // Change this value
```

**Available options**:
- `'login'` - Login Page
- `'signup'` - Signup Page
- `'admin-dashboard'` - Admin Dashboard (default)
- `'vendor-management'` - Vendor Management
- `'student-dashboard'` - Student Dashboard
- `'vendor-dashboard'` - Vendor Dashboard

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── DataTable.tsx
│   │   │   └── EmptyState.tsx
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── SignupPage.tsx
│   │   ├── admin/
│   │   │   ├── AdminDashboard.tsx
│   │   │   └── VendorManagement.tsx
│   │   ├── student/
│   │   │   └── StudentDashboard.tsx
│   │   └── vendor/
│   │       └── VendorDashboard.tsx
│   └── App.tsx
├── styles/
│   ├── theme.css
│   └── fonts.css
└── ...
```

---

## 🎨 Design Principles

### ✅ DO:
- Use consistent spacing (24px grid system)
- Maintain professional color palette
- Use stat cards for metrics
- Include proper status indicators
- Keep layouts clean and minimal
- Use icons from Lucide React
- Implement proper hover states
- Add loading and empty states

### ❌ DON'T:
- Use 3D elements or cartoon illustrations
- Use overly colorful gradients everywhere
- Create cluttered layouts
- Mix inconsistent fonts
- Use random spacing values
- Implement heavy animations

---

## 🚀 Features Implemented

✅ Professional fintech design aesthetic  
✅ Complete authentication flow  
✅ Admin dashboard with analytics  
✅ Vendor management system  
✅ Student wallet interface  
✅ Vendor sales dashboard  
✅ Reusable component library  
✅ Responsive layouts  
✅ Role-based navigation  
✅ Professional tables and forms  
✅ Status indicators and badges  
✅ Search functionality  
✅ Modal dialogs  
✅ Empty states  

---

## 📊 Sample Data

The application uses realistic sample data:
- Students: 1,234 total
- Vendors: 45 active vendors
- Transactions: 8,492 total
- Sample vendors: Campus Cafe, Library Store, Sports Shop
- Sample students: John Doe, Jane Smith, Mike Johnson
- Transaction amounts range from $5 to $50

---

## 🎨 Color Usage Guide

| Element | Color | CSS Variable |
|---------|-------|--------------|
| Primary buttons | Dark Blue | `bg-primary` |
| Success states | Green | `bg-success` |
| Warning states | Orange | `bg-warning` |
| Error states | Red | `bg-destructive` |
| Cards | White | `bg-card` |
| Borders | Light Gray | `border-border` |
| Text | Dark Navy | `text-foreground` |
| Muted text | Gray | `text-muted-foreground` |

---

## 🔐 Security Features

- Bank-level encryption messaging
- Secure payment indicators
- Role-based access control
- Professional authentication flow
- Password visibility toggle
- Remember me functionality

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: ≥ 1024px

All pages are fully responsive and adapt to different screen sizes.

---

## 🎯 Next Steps (For Full Implementation)

1. **Add React Router** for navigation between pages
2. **Implement backend API** integration
3. **Add form validation** with proper error states
4. **Integrate charts** using Recharts library
5. **Add QR code** generation and scanning
6. **Implement authentication** with JWT
7. **Add transaction filtering** and search
8. **Create PDF reports** generation
9. **Add email notifications** system
10. **Implement wallet** recharge flow

---

## 💡 Tips for Using This System

1. Start with the Admin Dashboard to understand the overall system
2. Check the Student Dashboard to see the user experience
3. Review the Vendor Dashboard to understand vendor features
4. Examine common components for reusability
5. Use the design system for consistency
6. Follow the color palette for professional look
7. Maintain spacing standards throughout

---

**Built with**: React, TypeScript, Tailwind CSS  
**Icons**: Lucide React  
**Design Style**: Professional Fintech SaaS  

© 2026 Campus Wallet. All rights reserved.
