import {
  DollarSign,
  TrendingUp,
  QrCode as QrCodeIcon,
  ShoppingBag,
  Calendar,
  Download,
} from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { StatCard } from '../common/StatCard';
import { DataTable } from '../common/DataTable';

export function VendorDashboard() {
  const transactions = [
    {
      id: 'TXN001',
      customer: 'John Doe',
      amount: '$12.50',
      date: 'May 28, 2026',
      time: '2:30 PM',
      status: 'Completed',
    },
    {
      id: 'TXN002',
      customer: 'Jane Smith',
      amount: '$8.00',
      date: 'May 28, 2026',
      time: '1:45 PM',
      status: 'Completed',
    },
    {
      id: 'TXN003',
      customer: 'Mike Johnson',
      amount: '$15.75',
      date: 'May 28, 2026',
      time: '12:30 PM',
      status: 'Completed',
    },
  ];

  const columns = [
    { key: 'id', label: 'Transaction ID' },
    { key: 'customer', label: 'Customer' },
    {
      key: 'amount',
      label: 'Amount',
      render: (value: string) => (
        <span className="font-semibold text-success">{value}</span>
      ),
    },
    {
      key: 'date',
      label: 'Date & Time',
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
      <Sidebar activeItem="dashboard" userRole="vendor" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Vendor Dashboard" userName="Campus Cafe" />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Today's Sales"
              value="$236.25"
              icon={DollarSign}
              trend={{ value: '12%', isPositive: true }}
              iconColor="text-success"
              iconBgColor="bg-success/10"
            />
            <StatCard
              title="This Month"
              value="$4,820"
              icon={Calendar}
              trend={{ value: '8%', isPositive: true }}
              iconColor="text-primary"
              iconBgColor="bg-primary/10"
            />
            <StatCard
              title="Total Transactions"
              value="342"
              icon={ShoppingBag}
              trend={{ value: '15%', isPositive: true }}
              iconColor="text-accent"
              iconBgColor="bg-accent/10"
            />
            <StatCard
              title="Avg. Order Value"
              value="$14.10"
              icon={TrendingUp}
              iconColor="text-warning"
              iconBgColor="bg-warning/10"
            />
          </div>

          {/* QR Code Section */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-48 h-48 bg-muted border-2 border-dashed border-border rounded-lg flex items-center justify-center flex-shrink-0">
                <div className="text-center">
                  <QrCodeIcon className="w-32 h-32 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Your QR Code</p>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-2">Payment QR Code</h3>
                <p className="text-muted-foreground mb-4">
                  Students can scan this QR code to make payments to your store.
                </p>
                <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-colors font-medium flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  Download QR Code
                </button>
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Today's Transactions</h3>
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
