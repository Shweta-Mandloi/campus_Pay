import { Check, X, Clock } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { DataTable } from '../common/DataTable';

export function WalletManagement() {
  const pendingRequests = [
    {
      id: 'REQ001',
      student: 'John Doe',
      studentId: 'STU12345',
      amount: '$50.00',
      requestDate: 'May 28, 2026',
      requestTime: '10:30 AM',
      status: 'Pending',
    },
    {
      id: 'REQ002',
      student: 'Jane Smith',
      studentId: 'STU12346',
      amount: '$100.00',
      requestDate: 'May 28, 2026',
      requestTime: '9:15 AM',
      status: 'Pending',
    },
    {
      id: 'REQ003',
      student: 'Mike Johnson',
      studentId: 'STU12347',
      amount: '$75.00',
      requestDate: 'May 27, 2026',
      requestTime: '4:45 PM',
      status: 'Approved',
    },
  ];

  const columns = [
    { key: 'id', label: 'Request ID' },
    {
      key: 'student',
      label: 'Student',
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
        <span className="font-semibold text-[#0f172a]">{value}</span>
      ),
    },
    {
      key: 'requestDate',
      label: 'Request Date',
      render: (value: string, row: any) => (
        <div>
          <div className="text-sm text-[#0f172a]">{value}</div>
          <div className="text-xs text-[#64748b]">{row.requestTime}</div>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${
            value === 'Pending'
              ? 'bg-[#f59e0b]/10 text-[#f59e0b]'
              : value === 'Approved'
              ? 'bg-[#10b981]/10 text-[#10b981]'
              : 'bg-[#ef4444]/10 text-[#ef4444]'
          }`}
        >
          {value === 'Pending' && <Clock className="w-3 h-3" />}
          {value === 'Approved' && <Check className="w-3 h-3" />}
          {value === 'Rejected' && <X className="w-3 h-3" />}
          {value}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row: any) =>
        row.status === 'Pending' ? (
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-[#10b981] text-white rounded-lg hover:bg-[#059669] transition-colors text-sm font-medium flex items-center gap-1">
              <Check className="w-4 h-4" />
              Approve
            </button>
            <button className="px-3 py-1 bg-[#ef4444] text-white rounded-lg hover:bg-[#dc2626] transition-colors text-sm font-medium flex items-center gap-1">
              <X className="w-4 h-4" />
              Reject
            </button>
          </div>
        ) : (
          <span className="text-sm text-[#64748b]">-</span>
        ),
    },
  ];

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeItem="wallet" userRole="admin" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Wallet Management" userName="Admin User" />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Pending Requests</p>
              <p className="text-2xl font-bold text-[#f59e0b]">2</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Approved Today</p>
              <p className="text-2xl font-bold text-[#10b981]">12</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Total Added Today</p>
              <p className="text-2xl font-bold text-[#0f172a]">$1,850</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Avg. Request</p>
              <p className="text-2xl font-bold text-[#0f172a]">$75.00</p>
            </div>
          </div>

          {/* Requests Table */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#0f172a] mb-4">Add Money Requests</h3>
            <DataTable columns={columns} data={pendingRequests} />
          </div>
        </main>
      </div>
    </div>
  );
}
