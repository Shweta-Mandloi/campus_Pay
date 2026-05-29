import { QrCode, DollarSign, Check } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';
import { useState } from 'react';

export function ScanToPay() {
  const [amount, setAmount] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handlePayment = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeItem="scan" userRole="student" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Scan to Pay" userName="John Doe" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl mx-auto">
            {/* QR Scanner */}
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-8 mb-6">
              <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] rounded-lg flex items-center justify-center mb-6 border-2 border-dashed border-[#cbd5e1]">
                <div className="text-center">
                  <QrCode className="w-32 h-32 text-[#cbd5e1] mx-auto mb-4" />
                  <p className="text-[#64748b]">Point camera at vendor QR code</p>
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-[#64748b] mb-2">Scanning for QR code...</p>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-[#1e40af] rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-[#1e40af] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-[#1e40af] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#0f172a] mb-4">Enter Amount</h3>

              <div className="mb-4">
                <label className="block text-sm font-medium text-[#0f172a] mb-2">
                  Payment Amount
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  />
                </div>
              </div>

              <div className="bg-[#f8fafc] rounded-lg p-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-[#64748b]">Vendor</span>
                  <span className="text-sm font-medium text-[#0f172a]">Campus Cafe</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#64748b]">Your Balance</span>
                  <span className="text-sm font-medium text-[#10b981]">$245.80</span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                className="w-full bg-[#1e40af] text-white py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold"
              >
                Pay Now
              </button>
            </div>
          </div>

          {/* Success Modal */}
          {showSuccess && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-8 max-w-sm mx-4 text-center">
                <div className="w-16 h-16 bg-[#10b981] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#0f172a] mb-2">Payment Successful!</h3>
                <p className="text-[#64748b] mb-4">Your payment of ${amount || '0.00'} was processed</p>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="px-6 py-2 bg-[#1e40af] text-white rounded-lg hover:bg-[#1e3a8a]"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
