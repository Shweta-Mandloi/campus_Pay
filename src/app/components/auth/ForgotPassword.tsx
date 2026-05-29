import { Mail, ArrowLeft, Wallet } from 'lucide-react';
import { useState } from 'react';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'email' | 'otp' | 'reset'>('email');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleSubmitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleSubmitOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('reset');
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

        <div className="bg-white border border-[#e2e8f0] rounded-lg p-8">
          <button className="flex items-center gap-2 text-sm text-[#64748b] hover:text-[#0f172a] mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </button>

          {step === 'email' && (
            <>
              <h2 className="text-2xl font-bold text-[#0f172a] mb-2">Forgot Password?</h2>
              <p className="text-[#64748b] mb-6">
                Enter your email and we'll send you a code to reset your password
              </p>

              <form onSubmit={handleSubmitEmail} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#0f172a] mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@university.edu"
                      className="w-full pl-11 pr-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1e40af] text-white py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold"
                >
                  Send Reset Code
                </button>
              </form>
            </>
          )}

          {step === 'otp' && (
            <>
              <h2 className="text-2xl font-bold text-[#0f172a] mb-2">Verify Code</h2>
              <p className="text-[#64748b] mb-6">
                We sent a 6-digit code to {email}
              </p>

              <form onSubmit={handleSubmitOTP} className="space-y-4">
                <div className="flex gap-3 justify-center mb-6">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => {
                        const newOtp = [...otp];
                        newOtp[index] = e.target.value;
                        setOtp(newOtp);
                      }}
                      className="w-12 h-12 text-center text-xl font-bold border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1e40af] text-white py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold"
                >
                  Verify Code
                </button>

                <p className="text-center text-sm text-[#64748b]">
                  Didn't receive code?{' '}
                  <button className="text-[#1e40af] hover:underline font-medium">Resend</button>
                </p>
              </form>
            </>
          )}

          {step === 'reset' && (
            <>
              <h2 className="text-2xl font-bold text-[#0f172a] mb-2">Reset Password</h2>
              <p className="text-[#64748b] mb-6">Create a new password for your account</p>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#0f172a] mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    className="w-full px-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0f172a] mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    className="w-full px-4 py-3 border border-[#cbd5e1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1e40af] text-white py-3 rounded-lg hover:bg-[#1e3a8a] transition-colors font-semibold"
                >
                  Reset Password
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
