import { Download, Filter, Search } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { DataTable } from '../common/DataTable';

export function TransactionHistory() {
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
    {
      id: 'TXN005',
      vendor: 'Campus Cafe',
      amount: '-$15.75',
      type: 'debit',
      date: 'May 24, 2026',
      time: '1:00 PM',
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
            row.type === 'credit' ? 'text-[#10b981]' : 'text-[#0f172a]'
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
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#10b981]/10 text-[#10b981]">
          {value}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <button className="text-[#1e40af] hover:underline text-sm font-medium flex items-center gap-1">
          <Download className="w-4 h-4" />
          Receipt
        </button>
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeItem="transactions" userRole="student" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Transaction History" userName="John Doe" />
        <main className="flex-1 overflow-y-auto p-6">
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
