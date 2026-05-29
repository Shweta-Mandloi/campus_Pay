import { Search, Filter, Download, AlertCircle } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { DataTable } from '../common/DataTable';

export function TransactionMonitoring() {
  const transactions = [
    {
      id: 'TXN001',
      student: 'John Doe (STU12345)',
      vendor: 'Campus Cafe',
      amount: '$12.50',
      status: 'Completed',
      date: 'May 28, 2026',
      time: '2:30 PM',
      flagged: false,
    },
    {
      id: 'TXN002',
      student: 'Jane Smith (STU12346)',
      vendor: 'Library Store',
      amount: '$8.00',
      status: 'Completed',
      date: 'May 28, 2026',
      time: '1:45 PM',
      flagged: false,
    },
    {
      id: 'TXN003',
      student: 'Mike Johnson (STU12347)',
      vendor: 'Sports Shop',
      amount: '$250.00',
      status: 'Pending',
      date: 'May 28, 2026',
      time: '12:30 PM',
      flagged: true,
    },
    {
      id: 'TXN004',
      student: 'Sarah Williams (STU12348)',
      vendor: 'Campus Cafe',
      amount: '$15.75',
      status: 'Completed',
      date: 'May 27, 2026',
      time: '4:15 PM',
      flagged: false,
    },
  ];

  const columns = [
    {
      key: 'id',
      label: 'Transaction ID',
      render: (value: string, row: any) => (
        <div className="flex items-center gap-2">
          {row.flagged && <AlertCircle className="w-4 h-4 text-[#ef4444]" />}
          <span>{value}</span>
        </div>
      ),
    },
    { key: 'student', label: 'Student' },
    { key: 'vendor', label: 'Vendor' },
    {
      key: 'amount',
      label: 'Amount',
      render: (value: string) => (
        <span className="font-semibold text-[#0f172a]">{value}</span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            value === 'Completed'
              ? 'bg-[#10b981]/10 text-[#10b981]'
              : value === 'Pending'
              ? 'bg-[#f59e0b]/10 text-[#f59e0b]'
              : 'bg-[#ef4444]/10 text-[#ef4444]'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'date',
      label: 'Date & Time',
      render: (value: string, row: any) => (
        <div>
          <div className="text-sm text-[#0f172a]">{value}</div>
          <div className="text-xs text-[#64748b]">{row.time}</div>
        </div>
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeItem="transactions" userRole="admin" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Transaction Monitoring" userName="Admin User" />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Fraud Alert */}
          <div className="bg-[#fef2f2] border border-[#ef4444]/20 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#ef4444] flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-[#0f172a] mb-1">Suspicious Activity Detected</h4>
              <p className="text-sm text-[#64748b]">
                1 transaction flagged for unusual amount. Review required.
              </p>
            </div>
            <button className="px-4 py-2 bg-[#ef4444] text-white rounded-lg text-sm font-medium hover:bg-[#dc2626]">
              Review
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Today's Transactions</p>
              <p className="text-2xl font-bold text-[#0f172a]">147</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Total Volume</p>
              <p className="text-2xl font-bold text-[#0f172a]">$8,492</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Success Rate</p>
              <p className="text-2xl font-bold text-[#10b981]">98.5%</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Flagged</p>
              <p className="text-2xl font-bold text-[#ef4444]">1</p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
              <input
                type="text"
                placeholder="Search transactions..."
                className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
              />
            </div>
            <button className="px-6 py-3 border border-[#cbd5e1] rounded-lg hover:bg-[#f8fafc] transition-colors font-medium flex items-center gap-2 justify-center">
              <Filter className="w-5 h-5" />
              Filter
            </button>
            <button className="px-6 py-3 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium flex items-center gap-2 justify-center">
              <Download className="w-5 h-5" />
              Export Report
            </button>
          </div>

          {/* Transactions Table */}
          <DataTable columns={columns} data={transactions} />
        </main>
      </div>
    </div>
  );
}
