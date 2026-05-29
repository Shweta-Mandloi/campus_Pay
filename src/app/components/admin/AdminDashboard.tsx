import { Users, Store, ArrowLeftRight, Wallet, TrendingUp, Clock } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { StatCard } from '../common/StatCard';
import { DataTable } from '../common/DataTable';

export function AdminDashboard() {
  const recentTransactions = [
    {
      id: 'TXN001',
      student: 'John Doe',
      vendor: 'Campus Cafe',
      amount: '$12.50',
      status: 'Completed',
      time: '2 mins ago',
    },
    {
      id: 'TXN002',
      student: 'Jane Smith',
      vendor: 'Library Store',
      amount: '$8.00',
      status: 'Completed',
      time: '5 mins ago',
    },
    {
      id: 'TXN003',
      student: 'Mike Johnson',
      vendor: 'Sports Shop',
      amount: '$25.00',
      status: 'Pending',
      time: '10 mins ago',
    },
    {
      id: 'TXN004',
      student: 'Sarah Williams',
      vendor: 'Campus Cafe',
      amount: '$15.75',
      status: 'Completed',
      time: '15 mins ago',
    },
  ];

  const columns = [
    { key: 'id', label: 'Transaction ID' },
    { key: 'student', label: 'Student' },
    { key: 'vendor', label: 'Vendor' },
    {
      key: 'amount',
      label: 'Amount',
      render: (value: string) => (
        <span className="font-semibold text-foreground">{value}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            value === 'Completed'
              ? 'bg-success/10 text-success'
              : value === 'Pending'
              ? 'bg-warning/10 text-warning'
              : 'bg-destructive/10 text-destructive'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'time',
      label: 'Time',
      render: (value: string) => (
        <span className="text-muted-foreground flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {value}
        </span>
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeItem="dashboard" userRole="admin" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Dashboard" userName="Admin User" />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Students"
              value="1,234"
              icon={Users}
              trend={{ value: '12%', isPositive: true }}
              iconColor="text-primary"
              iconBgColor="bg-primary/10"
            />
            <StatCard
              title="Total Vendors"
              value="45"
              icon={Store}
              trend={{ value: '5%', isPositive: true }}
              iconColor="text-accent"
              iconBgColor="bg-accent/10"
            />
            <StatCard
              title="Total Transactions"
              value="8,492"
              icon={ArrowLeftRight}
              trend={{ value: '18%', isPositive: true }}
              iconColor="text-success"
              iconBgColor="bg-success/10"
            />
            <StatCard
              title="Total Wallet Balance"
              value="$125,420"
              icon={Wallet}
              trend={{ value: '8%', isPositive: true }}
              iconColor="text-warning"
              iconBgColor="bg-warning/10"
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Transaction Overview</h3>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                {/* Chart would go here */}
                <div className="text-center">
                  <TrendingUp className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                  <p>Transaction chart visualization</p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Revenue Analytics</h3>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                {/* Chart would go here */}
                <div className="text-center">
                  <TrendingUp className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                  <p>Revenue chart visualization</p>
                </div>
              </div>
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
            <DataTable columns={columns} data={recentTransactions} />
          </div>
        </main>
      </div>
    </div>
  );
}
