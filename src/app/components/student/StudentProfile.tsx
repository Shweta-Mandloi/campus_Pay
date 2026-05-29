import { User, Mail, Phone, Lock, Shield } from 'lucide-react';
import { Sidebar } from '../common/Sidebar';
import { Navbar } from '../common/Navbar';

export function StudentProfile() {
  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeItem="profile" userRole="student" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Profile" userName="John Doe" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-[#e2e8f0] rounded-lg p-6 text-center">
                <div className="w-24 h-24 bg-[#1e40af] rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#0f172a] mb-1">John Doe</h3>
                <p className="text-[#64748b] mb-4">Student ID: STU12345</p>
                <div className="pt-4 border-t border-[#e2e8f0]">
                  <div className="text-sm text-[#64748b] mb-1">Wallet Balance</div>
                  <div className="text-2xl font-bold text-[#10b981]">$245.80</div>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
                <h3 className="text-lg font-semibold text-[#0f172a] mb-4">Personal Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                      <input
                        type="text"
                        value="John Doe"
                        className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                      <input
                        type="email"
                        value="john.doe@university.edu"
                        className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                      <input
                        type="tel"
                        value="+1 234 567 8900"
                        className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                    </div>
                  </div>

                  <button className="w-full bg-[#1e40af] text-white py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold">
                    Save Changes
                  </button>
                </div>
              </div>

              {/* Security Settings */}
              <div className="bg-white border border-[#e2e8f0] rounded-lg p-6">
                <h3 className="text-lg font-semibold text-[#0f172a] mb-4">Security Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                      <input
                        type="password"
                        placeholder="Enter current password"
                        className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0f172a] mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                      <input
                        type="password"
                        placeholder="Enter new password"
                        className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      />
                    </div>
                  </div>

                  <button className="w-full bg-[#1e40af] text-white py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold">
                    Change Password
                  </button>

                  <div className="flex items-center gap-3 p-4 bg-[#f8fafc] rounded-lg border border-[#e2e8f0]">
                    <Shield className="w-5 h-5 text-[#10b981]" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#0f172a]">Two-Factor Authentication</p>
                      <p className="text-xs text-[#64748b]">Add an extra layer of security</p>
                    </div>
                    <button className="px-4 py-2 border border-[#cbd5e1] rounded-lg text-sm font-medium hover:bg-white transition-colors">
                      Enable
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
