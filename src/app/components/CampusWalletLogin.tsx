import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Wallet,
  CreditCard,
  Shield,
  Smartphone,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';

export function CampusWalletLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password, rememberMe });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1629] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Subtle background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[#4f46e5]/10 to-[#7c3aed]/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-[#06b6d4]/8 to-[#3b82f6]/8 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-0">
          {/* Left Side - Branding & Features */}
          <div className="hidden lg:flex flex-col justify-center p-12 xl:p-16 relative">
            {/* Logo & Brand */}
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] flex items-center justify-center shadow-lg shadow-[#4f46e5]/50">
                  <Wallet className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Campus Wallet</h1>
                  <p className="text-cyan-400 text-sm font-medium">Secure Campus Payments</p>
                </div>
              </div>
              <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                Your all-in-one digital payment solution for campus life. Fast, secure, and convenient.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#4f46e5]/10 border border-[#4f46e5]/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-[#4f46e5]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Bank-Level Security</h3>
                  <p className="text-gray-400 text-sm">256-bit encryption keeps your transactions secure</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#06b6d4]/10 border border-[#06b6d4]/20 flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-6 h-6 text-[#06b6d4]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Instant Payments</h3>
                  <p className="text-gray-400 text-sm">Pay at campus stores with a single tap</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-[#8b5cf6]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Track Spending</h3>
                  <p className="text-gray-400 text-sm">Real-time analytics and spending insights</p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="w-4 h-4 text-[#4f46e5]" />
                  <p className="text-xs text-gray-400">Active Users</p>
                </div>
                <p className="text-2xl font-bold text-white">15,000+</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-[#06b6d4]" />
                  <p className="text-xs text-gray-400">Secure Trans.</p>
                </div>
                <p className="text-2xl font-bold text-white">99.9%</p>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="flex items-center justify-center p-6 sm:p-8">
            <div className="w-full max-w-md">
              {/* Mobile Logo */}
              <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4f46e5] to-[#7c3aed] flex items-center justify-center shadow-lg shadow-[#4f46e5]/50">
                  <Wallet className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Campus Wallet</h1>
                  <p className="text-cyan-400 text-xs font-medium">Secure Campus Payments</p>
                </div>
              </div>

              {/* Login Card */}
              <div className="bg-white/[0.05] backdrop-blur-xl rounded-2xl border border-white/10 p-8 sm:p-10 shadow-xl">
                {/* Header */}
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
                  <p className="text-gray-400">Sign in to access your campus wallet</p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                  {/* Email Input */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors group-focus-within:text-cyan-400">
                        <Mail className="w-5 h-5" />
                      </div>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="student@university.edu"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                      Password
                    </label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors group-focus-within:text-cyan-400">
                        <Lock className="w-5 h-5" />
                      </div>
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-12 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 transition-all"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2.5 cursor-pointer group">
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="peer w-5 h-5 rounded bg-white/5 border border-white/10 text-cyan-400 focus:ring-2 focus:ring-cyan-400/50 cursor-pointer"
                        />
                        <div className="absolute inset-0 rounded bg-gradient-to-br from-cyan-400 to-blue-500 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
                      </div>
                      <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                        Remember me
                      </span>
                    </label>
                    <button
                      type="button"
                      className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Login Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] text-white font-semibold py-4 rounded-xl hover:shadow-lg hover:shadow-[#4f46e5]/30 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    Sign In to Wallet
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 text-gray-500 bg-transparent">New to Campus Wallet?</span>
                  </div>
                </div>

                {/* Create Account Button */}
                <button
                  type="button"
                  className="w-full bg-white/5 border border-white/10 text-white font-medium py-4 rounded-xl hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Create Account
                  <ArrowRight className="w-5 h-5" />
                </button>

                {/* Security Badge */}
                <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span>Secured with 256-bit encryption</span>
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-6 text-center space-y-2">
                <p className="text-sm text-gray-500">
                  By continuing, you agree to our{' '}
                  <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                    Terms of Service
                  </button>
                  {' '}and{' '}
                  <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                    Privacy Policy
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Badge */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 hidden sm:block">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <span className="text-sm text-gray-400">All systems operational</span>
        </div>
      </div>
    </div>
  );
}
