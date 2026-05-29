import { Plus, Search, DollarSign, User } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { DataTable } from '../common/DataTable';

export function StudentManagement() {
  const students = [
    {
      id: 'STU12345',
      name: 'John Doe',
      email: 'john.doe@university.edu',
      phone: '+1 234 567 8900',
      balance: '$245.80',
      status: 'Active',
    },
    {
      id: 'STU12346',
      name: 'Jane Smith',
      email: 'jane.smith@university.edu',
      phone: '+1 234 567 8901',
      balance: '$180.50',
      status: 'Active',
    },
    {
      id: 'STU12347',
      name: 'Mike Johnson',
      email: 'mike.johnson@university.edu',
      phone: '+1 234 567 8902',
      balance: '$92.00',
      status: 'Active',
    },
    {
      id: 'STU12348',
      name: 'Sarah Williams',
      email: 'sarah.williams@university.edu',
      phone: '+1 234 567 8903',
      balance: '$320.75',
      status: 'Active',
    },
  ];

  const columns = [
    { key: 'id', label: 'Student ID' },
    {
      key: 'name',
      label: 'Name',
      render: (value: string, row: any) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1e40af] rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-medium text-[#0f172a]">{value}</div>
            <div className="text-xs text-[#64748b]">{row.email}</div>
          </div>
        </div>
      ),
    },
    { key: 'phone', label: 'Phone' },
    {
      key: 'balance',
      label: 'Wallet Balance',
      render: (value: string) => (
        <span className="font-semibold text-[#10b981]">{value}</span>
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
        <button className="px-4 py-2 border border-[#cbd5e1] rounded-lg hover:bg-[#f8fafc] transition-colors text-sm font-medium flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          Add Money
        </button>
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeItem="students" userRole="admin" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Student Management" userName="Admin User" />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Total Students</p>
              <p className="text-2xl font-bold text-[#0f172a]">1,234</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Active Users</p>
              <p className="text-2xl font-bold text-[#10b981]">1,180</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Total Balance</p>
              <p className="text-2xl font-bold text-[#0f172a]">$125,420</p>
            </div>
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <p className="text-sm text-[#64748b] mb-1">Avg. Balance</p>
              <p className="text-2xl font-bold text-[#0f172a]">$101.64</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
              <input
                type="text"
                placeholder="Search students..."
                className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
              />
            </div>
            <button className="px-6 py-3 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a] transition-colors font-medium flex items-center gap-2 justify-center">
              <Plus className="w-5 h-5" />
              Add Student
            </button>
          </div>

          {/* Students Table */}
          <DataTable columns={columns} data={students} />
        </main>
      </div>
    </div>
  );
}
