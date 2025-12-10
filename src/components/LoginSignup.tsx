import { useState } from 'react';
import { Mail, Phone } from 'lucide-react';

export default function LoginSignup({ onLogin }: { onLogin: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');

  return (
    <div className="min-h-screen bg-black flex flex-col px-6 py-12">
      {/* Logo */}
      <div className="text-center mb-12 mt-8">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#00FF57] to-[#00cc44] flex items-center justify-center shadow-[0_0_40px_rgba(0,255,87,0.4)]">
          <span className="text-4xl">⚽</span>
        </div>
        <h1 className="text-2xl tracking-wider text-white mb-1">
          FUTSAL HUB
        </h1>
        <p className="text-[#00FF57] tracking-widest">KARACHI</p>
      </div>

      {/* Toggle Login/Signup */}
      <div className="flex gap-2 mb-8 bg-zinc-900 p-1 rounded-xl">
        <button
          onClick={() => setIsLogin(true)}
          className={`flex-1 py-3 rounded-lg transition-all ${
            isLogin
              ? 'bg-[#00FF57] text-black'
              : 'text-zinc-400'
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setIsLogin(false)}
          className={`flex-1 py-3 rounded-lg transition-all ${
            !isLogin
              ? 'bg-[#00FF57] text-black'
              : 'text-zinc-400'
          }`}
        >
          Sign Up
        </button>
      </div>

      {/* Login Method Selector */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setLoginMethod('email')}
          className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
            loginMethod === 'email'
              ? 'border-[#00FF57] bg-[#00FF57]/10 text-[#00FF57]'
              : 'border-zinc-800 text-zinc-500'
          }`}
        >
          <Mail className="w-5 h-5" />
          Email
        </button>
        <button
          onClick={() => setLoginMethod('phone')}
          className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
            loginMethod === 'phone'
              ? 'border-[#00FF57] bg-[#00FF57]/10 text-[#00FF57]'
              : 'border-zinc-800 text-zinc-500'
          }`}
        >
          <Phone className="w-5 h-5" />
          Phone
        </button>
      </div>

      {/* Form Fields */}
      <div className="space-y-4 mb-6">
        {!isLogin && (
          <div>
            <label className="text-sm text-zinc-400 mb-2 block">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:border-[#00FF57] focus:outline-none transition-colors"
            />
          </div>
        )}

        <div>
          <label className="text-sm text-zinc-400 mb-2 block">
            {loginMethod === 'email' ? 'Email Address' : 'Phone Number'}
          </label>
          <input
            type={loginMethod === 'email' ? 'email' : 'tel'}
            placeholder={loginMethod === 'email' ? 'your@email.com' : '+92 300 1234567'}
            className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:border-[#00FF57] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:border-[#00FF57] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onLogin}
        className="w-full bg-gradient-to-r from-[#00FF57] to-[#00cc44] text-black py-4 rounded-xl shadow-[0_0_30px_rgba(0,255,87,0.3)] active:scale-95 transition-transform mb-4"
      >
        {isLogin ? 'Login' : 'Create Account'}
      </button>

      {!isLogin && (
        <button
          onClick={onLogin}
          className="w-full bg-zinc-900 border-2 border-[#00FF57] text-[#00FF57] py-4 rounded-xl active:scale-95 transition-transform"
        >
          Create Team
        </button>
      )}

      {/* Forgot Password */}
      {isLogin && (
        <button className="text-zinc-500 text-sm text-center mt-4">
          Forgot Password?
        </button>
      )}
    </div>
  );
}
