import {
  Wallet,
  QrCode,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  Plus,
} from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { DataTable } from '../common/DataTable';

export function StudentDashboard() {
  const transactions = [
    {
      id: 'TXN001',
      vendor: 'Campus Cafe',
      amount: '-$12.50',
      type: 'debit',
      date: 'May 28, 2026',
      time: '2:30 PM',
      status: 'Completed',
    },
    {
      id: 'TXN002',
      vendor: 'Wallet Recharge',
      amount: '+$50.00',
      type: 'credit',
      date: 'May 27, 2026',
      time: '10:15 AM',
      status: 'Completed',
    },
    {
      id: 'TXN003',
      vendor: 'Library Store',
      amount: '-$8.00',
      type: 'debit',
      date: 'May 26, 2026',
      time: '4:45 PM',
      status: 'Completed',
    },
    {
      id: 'TXN004',
      vendor: 'Sports Shop',
      amount: '-$25.00',
      type: 'debit',
      date: 'May 25, 2026',
      time: '11:20 AM',
      status: 'Completed',
    },
  ];

  const columns = [
    { key: 'id', label: 'Transaction ID' },
    { key: 'vendor', label: 'Vendor/Description' },
    {
      key: 'amount',
      label: 'Amount',
      render: (value: string, row: any) => (
        <span
          className={`font-semibold ${
            row.type === 'credit' ? 'text-success' : 'text-foreground'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'date',
      label: 'Date',
      render: (value: string, row: any) => (
        <div>
          <div className="text-sm text-foreground">{value}</div>
          <div className="text-xs text-muted-foreground">{row.time}</div>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
          {value}
        </span>
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeItem="dashboard" userRole="student" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Dashboard" userName="John Doe" />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Wallet Balance Card */}
          <div className="bg-gradient-to-br from-primary to-accent rounded-lg p-8 mb-8 text-white">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-white/80 mb-2">Available Balance</p>
                <h2 className="text-5xl font-bold">$245.80</h2>
              </div>
              <Wallet className="w-12 h-12 text-white/80" />
            </div>
            <div className="flex gap-4">
              <button className="flex-1 bg-white text-primary py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors flex items-center justify-center gap-2">
                <QrCode className="w-5 h-5" />
                Scan to Pay
              </button>
              <button className="flex-1 bg-white/10 backdrop-blur-sm text-white py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" />
                Add Money
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">This Month Spent</p>
                <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 text-destructive" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground">$154.20</h3>
              <p className="text-xs text-muted-foreground mt-1">24 transactions</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">Added This Month</p>
                <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                  <ArrowDownLeft className="w-5 h-5 text-success" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground">$200.00</h3>
              <p className="text-xs text-muted-foreground mt-1">2 recharges</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-muted-foreground">Avg. Transaction</p>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground">$6.42</h3>
              <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
            </div>
          </div>

          {/* Recent Transactions */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
              <button className="text-primary hover:underline text-sm font-medium">
                View All
              </button>
            </div>
            <DataTable columns={columns} data={transactions} />
          </div>
        </main>
      </div>
    </div>
  );
}
