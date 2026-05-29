import { QrCode as QrCodeIcon, Download, RefreshCw } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';

export function VendorQR() {
  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeItem="qr" userRole="vendor" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="QR Code Management" userName="Campus Cafe" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* QR Display */}
              <div className="bg-white border border-[#e2e8f0] rounded-lg p-8">
                <h3 className="text-lg font-semibold text-[#0f172a] mb-6 text-center">
                  Your Payment QR Code
                </h3>

                <div className="aspect-square bg-white border-2 border-[#e2e8f0] rounded-lg flex items-center justify-center mb-6">
                  <QrCodeIcon className="w-64 h-64 text-[#0f172a]" />
                </div>

                <div className="space-y-3">
                  <button className="w-full bg-[#1e40af] text-white py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" />
                    Download QR Code
                  </button>

                  <button className="w-full border border-[#cbd5e1] py-3 rounded-lg hover:bg-[#f8fafc] transition-colors font-semibold flex items-center justify-center gap-2">
                    <RefreshCw className="w-5 h-5" />
                    Generate New QR
                  </button>
                </div>
              </div>

              {/* QR Info */}
              <div className="space-y-6">
                <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-[#0f172a] mb-4">QR Code Details</h3>

                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-[#e2e8f0]">
                      <span className="text-[#64748b]">Vendor ID</span>
                      <span className="font-medium text-[#0f172a]">VEN001</span>
                    </div>

                    <div className="flex justify-between py-2 border-b border-[#e2e8f0]">
                      <span className="text-[#64748b]">Shop Name</span>
                      <span className="font-medium text-[#0f172a]">Campus Cafe</span>
                    </div>

                    <div className="flex justify-between py-2 border-b border-[#e2e8f0]">
                      <span className="text-[#64748b]">QR Status</span>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#10b981]/10 text-[#10b981]">
                        Active
                      </span>
                    </div>

                    <div className="flex justify-between py-2">
                      <span className="text-[#64748b]">Last Updated</span>
                      <span className="font-medium text-[#0f172a]">May 28, 2026</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#eff6ff] border border-[#3b82f6]/20 rounded-lg p-6">
                  <h4 className="font-semibold text-[#0f172a] mb-2">How to use:</h4>
                  <ul className="space-y-2 text-sm text-[#64748b]">
                    <li className="flex gap-2">
                      <span>1.</span>
                      <span>Display this QR code at your shop counter</span>
                    </li>
                    <li className="flex gap-2">
                      <span>2.</span>
                      <span>Students scan the code using Campus Wallet app</span>
                    </li>
                    <li className="flex gap-2">
                      <span>3.</span>
                      <span>They enter the amount and confirm payment</span>
                    </li>
                    <li className="flex gap-2">
                      <span>4.</span>
                      <span>You receive instant payment notification</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
