import { DollarSign, Clock } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { useState } from 'react';

export function AddMoneyRequest() {
  const [amount, setAmount] = useState('');

  const pendingRequests = [
    {
      id: 'REQ001',
      amount: '$50.00',
      status: 'Pending',
      date: 'May 28, 2026',
      time: '10:30 AM',
    },
    {
      id: 'REQ002',
      amount: '$100.00',
      status: 'Approved',
      date: 'May 25, 2026',
      time: '2:15 PM',
    },
  ];

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeItem="add-money" userRole="student" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Add Money" userName="John Doe" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            {/* Add Money Form */}
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-[#0f172a] mb-4">Request Add Money</h3>

              <div className="mb-4">
                <label className="block text-sm font-medium text-[#0f172a] mb-2">
                  Amount to Add
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg text-xl font-semibold focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  />
                </div>
              </div>

              <div className="bg-[#f8fafc] rounded-lg p-4 mb-4">
                <p className="text-sm text-[#64748b] mb-2">Current Balance</p>
                <p className="text-2xl font-bold text-[#0f172a]">$245.80</p>
              </div>

              <button className="w-full bg-[#1e40af] text-white py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold">
                Submit Request
              </button>
            </div>

            {/* Request History */}
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#0f172a] mb-4">Request History</h3>

              <div className="space-y-3">
                {pendingRequests.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-4 border border-[#e2e8f0] rounded-lg"
                  >
                    <div>
                      <p className="font-semibold text-[#0f172a]">{request.amount}</p>
                      <div className="flex items-center gap-2 text-sm text-[#64748b] mt-1">
                        <Clock className="w-4 h-4" />
                        {request.date} at {request.time}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        request.status === 'Approved'
                          ? 'bg-[#10b981]/10 text-[#10b981]'
                          : 'bg-[#f59e0b]/10 text-[#f59e0b]'
                      }`}
                    >
                      {request.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
