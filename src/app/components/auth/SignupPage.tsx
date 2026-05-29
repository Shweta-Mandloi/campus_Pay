import { Eye, EyeOff, Mail, Lock, User, Wallet } from 'lucide-react';
import { useState } from 'react';

export function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
  });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Account created for: ${formData.email} as ${formData.role}`);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-lg bg-[#1e40af] flex items-center justify-center">
            <Wallet className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#0f172a]">Campus Wallet</h1>
            <p className="text-[#64748b] text-sm">Secure Campus Payments</p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white border border-[#e2e8f0] rounded-lg p-8 shadow-sm">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#0f172a] mb-2">Create Account</h2>
            <p className="text-[#64748b]">Join Campus Wallet today</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#0f172a] mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                <input
                  id="name"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="John Doe"
                  className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#0f172a] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="student@university.edu"
                  className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  required
                />
              </div>
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-[#0f172a] mb-2">Account Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'student' })}
                  className={`px-4 py-3 border rounded-lg font-medium transition-colors ${
                    formData.role === 'student'
                      ? 'border-[#1e40af] bg-[#1e40af] text-white'
                      : 'border-[#cbd5e1] bg-white text-[#0f172a] hover:border-[#1e40af]'
                  }`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'vendor' })}
                  className={`px-4 py-3 border rounded-lg font-medium transition-colors ${
                    formData.role === 'vendor'
                      ? 'border-[#1e40af] bg-[#1e40af] text-white'
                      : 'border-[#cbd5e1] bg-white text-[#0f172a] hover:border-[#1e40af]'
                  }`}
                >
                  Vendor
                </button>
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#0f172a] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Create a password"
                  className="w-full pl-11 pr-12 py-3 border border-[#cbd5e1] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#0f172a] mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="Confirm your password"
                  className="w-full pl-11 pr-12 py-3 border border-[#cbd5e1] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b]"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#1e40af] text-white py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold mt-6"
            >
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-[#64748b] text-sm">
            Already have an account?{' '}
            <button className="text-[#1e40af] hover:underline font-medium">Sign In</button>
          </p>
        </div>
      </div>
    </div>
  );
}
