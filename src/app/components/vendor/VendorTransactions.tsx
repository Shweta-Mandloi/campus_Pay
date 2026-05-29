import { Search, Download, Calendar } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { DataTable } from '../common/DataTable';

export function VendorTransactions() {
  const transactions = [
    {
      id: 'TXN001',
      customer: 'John Doe',
      studentId: 'STU12345',
      amount: '$12.50',
      date: 'May 28, 2026',
      time: '2:30 PM',
      status: 'Completed',
    },
    {
      id: 'TXN002',
      customer: 'Jane Smith',
      studentId: 'STU12346',
      amount: '$8.00',
      date: 'May 28, 2026',
      time: '1:45 PM',
      status: 'Completed',
    },
    {
      id: 'TXN003',
      customer: 'Mike Johnson',
      studentId: 'STU12347',
      amount: '$15.75',
      date: 'May 28, 2026',
      time: '12:30 PM',
      status: 'Completed',
    },
    {
      id: 'TXN004',
      customer: 'Sarah Williams',
      studentId: 'STU12348',
      amount: '$22.00',
      date: 'May 27, 2026',
      time: '4:15 PM',
      status: 'Completed',
    },
  ];

  const columns = [
    { key: 'id', label: 'Transaction ID' },
    {
      key: 'customer',
      label: 'Customer',
      render: (value: string, row: any) => (
        <div>
          <div className="font-medium text-[#0f172a]">{value}</div>
          <div className="text-xs text-[#64748b]">{row.studentId}</div>
        </div>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (value: string) => (
        <span className="font-semibold text-[#10b981]">{value}</span>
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
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#10b981]/10 text-[#10b981]">
          {value}
        </span>
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeItem="transactions" userRole="vendor" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Transactions" userName="Campus Cafe" />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Revenue Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Today's Revenue</p>
              <p className="text-2xl font-bold text-[#0f172a]">$236.25</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">This Week</p>
              <p className="text-2xl font-bold text-[#0f172a]">$1,450.00</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">This Month</p>
              <p className="text-2xl font-bold text-[#0f172a]">$4,820.00</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Total Transactions</p>
              <p className="text-2xl font-bold text-[#0f172a]">342</p>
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
              <Calendar className="w-5 h-5" />
              Date Range
            </button>
            <button className="px-6 py-3 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium flex items-center gap-2 justify-center">
              <Download className="w-5 h-5" />
              Export
            </button>
          </div>

          {/* Transactions Table */}
          <DataTable columns={columns} data={transactions} />
        </main>
      </div>
    </div>
  );
}
