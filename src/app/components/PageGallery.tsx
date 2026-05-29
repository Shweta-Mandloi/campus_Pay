import { useState } from 'react';
import { LoginPage } from './auth/LoginPage';
import { SignupPage } from './auth/SignupPage';
import { ForgotPassword } from './auth/ForgotPassword';
import { AdminDashboard } from './admin/AdminDashboard';
import { VendorManagement } from './admin/VendorManagement';
import { StudentManagement } from './admin/StudentManagement';
import { TransactionMonitoring } from './admin/TransactionMonitoring';
import { WalletManagement } from './admin/WalletManagement';
import { StudentDashboard } from './student/StudentDashboard';
import { ScanToPay } from './student/ScanToPay';
import { TransactionHistory } from './student/TransactionHistory';
import { AddMoneyRequest } from './student/AddMoneyRequest';
import { StudentProfile } from './student/StudentProfile';
import { VendorDashboard } from './vendor/VendorDashboard';
import { VendorQR } from './vendor/VendorQR';
import { VendorTransactions } from './vendor/VendorTransactions';
import { ExternalLink } from 'lucide-react';

interface PageInfo {
  id: string;
  title: string;
  category: string;
  component: React.ReactNode;
  description: string;
}

export function PageGallery() {
  const [selectedPage, setSelectedPage] = useState<string | null>(null);

  const pages: PageInfo[] = [
    // Authentication
    {
      id: 'login',
      title: 'Login Page',
      category: 'Authentication Pages',
      component: <LoginPage />,
      description: 'Professional split-screen login with branding',
    },
    {
      id: 'signup',
      title: 'Signup Page',
      category: 'Authentication Pages',
      component: <SignupPage />,
      description: 'Account creation with role selection',
    },
    {
      id: 'forgot-password',
      title: 'Forgot Password',
      category: 'Authentication Pages',
      component: <ForgotPassword />,
      description: 'Password recovery with OTP verification',
    },

    // Admin Panel
    {
      id: 'admin-dashboard',
      title: 'Admin Dashboard',
      category: 'Admin Panel',
      component: <AdminDashboard />,
      description: 'Main admin dashboard with stats and analytics',
    },
    {
      id: 'vendor-management',
      title: 'Vendor Management',
      category: 'Admin Panel',
      component: <VendorManagement />,
      description: 'Manage vendors, QR codes, and permissions',
    },
    {
      id: 'student-management',
      title: 'Student Management',
      category: 'Admin Panel',
      component: <StudentManagement />,
      description: 'Manage students and wallet balances',
    },
    {
      id: 'transaction-monitoring',
      title: 'Transaction Monitoring',
      category: 'Admin Panel',
      component: <TransactionMonitoring />,
      description: 'Monitor all transactions and detect fraud',
    },
    {
      id: 'wallet-management',
      title: 'Wallet Management',
      category: 'Admin Panel',
      component: <WalletManagement />,
      description: 'Approve/reject money addition requests',
    },

    // Student Panel
    {
      id: 'student-dashboard',
      title: 'Student Dashboard',
      category: 'Student Panel',
      component: <StudentDashboard />,
      description: 'Student wallet and payment interface',
    },
    {
      id: 'scan-to-pay',
      title: 'Scan to Pay',
      category: 'Student Panel',
      component: <ScanToPay />,
      description: 'QR code scanner for quick payments',
    },
    {
      id: 'transaction-history',
      title: 'Transaction History',
      category: 'Student Panel',
      component: <TransactionHistory />,
      description: 'View all past transactions',
    },
    {
      id: 'add-money-request',
      title: 'Add Money Request',
      category: 'Student Panel',
      component: <AddMoneyRequest />,
      description: 'Request wallet balance top-up',
    },
    {
      id: 'student-profile',
      title: 'Student Profile',
      category: 'Student Panel',
      component: <StudentProfile />,
      description: 'Manage profile and security settings',
    },

    // Vendor Panel
    {
      id: 'vendor-dashboard',
      title: 'Vendor Dashboard',
      category: 'Vendor Panel',
      component: <VendorDashboard />,
      description: 'Vendor sales and QR code management',
    },
    {
      id: 'vendor-qr',
      title: 'Vendor QR Code',
      category: 'Vendor Panel',
      component: <VendorQR />,
      description: 'Generate and manage payment QR codes',
    },
    {
      id: 'vendor-transactions',
      title: 'Vendor Transactions',
      category: 'Vendor Panel',
      component: <VendorTransactions />,
      description: 'View all sales and revenue analytics',
    },
  ];

  const categories = Array.from(new Set(pages.map(p => p.category)));

  if (selectedPage) {
    const page = pages.find(p => p.id === selectedPage);
    return (
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 z-50 bg-white border-b border-[#e2e8f0] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <button
                onClick={() => setSelectedPage(null)}
                className="text-sm text-[#1e40af] hover:underline mb-2"
              >
                ← Back to Gallery
              </button>
              <h1 className="text-2xl font-bold text-[#0f172a]">{page?.title}</h1>
              <p className="text-sm text-[#64748b]">{page?.description}</p>
            </div>
          </div>
        </div>
        <div className="w-full">{page?.component}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-[#0f172a] mb-4">Campus Wallet</h1>
          <p className="text-xl text-[#64748b] mb-2">Complete Payment System Design</p>
          <p className="text-[#64748b]">Click any page to view full design</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 border border-[#e2e8f0] text-center">
            <div className="text-3xl font-bold text-[#1e40af] mb-1">{pages.length}</div>
            <div className="text-sm text-[#64748b]">Total Pages</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-[#e2e8f0] text-center">
            <div className="text-3xl font-bold text-[#06b6d4] mb-1">{categories.length}</div>
            <div className="text-sm text-[#64748b]">Categories</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-[#e2e8f0] text-center">
            <div className="text-3xl font-bold text-[#10b981] mb-1">15+</div>
            <div className="text-sm text-[#64748b]">Components</div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-[#e2e8f0] text-center">
            <div className="text-3xl font-bold text-[#f59e0b] mb-1">100%</div>
            <div className="text-sm text-[#64748b]">Responsive</div>
          </div>
        </div>
      </div>

      {/* Page Grid by Category */}
      <div className="max-w-7xl mx-auto">
        {categories.map((category) => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-bold text-[#0f172a] mb-6">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pages
                .filter((p) => p.category === category)
                .map((page) => (
                  <button
                    key={page.id}
                    onClick={() => setSelectedPage(page.id)}
                    className="bg-white rounded-lg border-2 border-[#e2e8f0] hover:border-[#1e40af] transition-all overflow-hidden text-left group"
                  >
                    {/* Preview Area */}
                    <div className="h-64 bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 transform scale-[0.3] origin-top-left">
                        <div className="pointer-events-none">{page.component}</div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
                      <div className="absolute bottom-4 right-4 bg-[#1e40af] text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-[#0f172a] mb-2 group-hover:text-[#1e40af] transition-colors">
                        {page.title}
                      </h3>
                      <p className="text-sm text-[#64748b]">{page.description}</p>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#e2e8f0] text-center">
        <p className="text-[#64748b] mb-4">
          Professional fintech design system for campus payments
        </p>
        <div className="flex items-center justify-center gap-8 text-sm text-[#64748b]">
          <div>React + TypeScript</div>
          <div>Tailwind CSS</div>
          <div>Lucide Icons</div>
          <div>Responsive Design</div>
        </div>
        <p className="text-sm text-[#64748b] mt-4">© 2026 Campus Wallet. All rights reserved.</p>
      </div>
    </div>
  );
}
