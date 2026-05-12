import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Mail, Lock, Flower } from 'lucide-react';

export function SignInScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div 
      className="min-h-screen px-6 py-8 relative overflow-hidden" 
      style={{ 
        background: 'linear-gradient(180deg, #FDFBF7 0%, #F5F1EB 100%)', 
        fontFamily: 'var(--font-inter)' 
      }}
    >
      {/* Subtle Background Decoration */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, #C9A69A 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/4 left-0 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, #D4D8D4 0%, transparent 70%)' }} />
      </div>
      
      {/* Minimal Floral Accent */}
      <div className="flex justify-center mb-12 pt-8 relative z-10">
        <div className="w-20 h-20 rounded-full border border-[#E8E3DB] flex items-center justify-center">
          <Flower className="w-10 h-10" style={{ color: 'var(--accent-rose)' }} strokeWidth={1.5} />
        </div>
      </div>

      {/* Logo & Title */}
      <div className="text-center mb-12 relative z-10">
        <h1 
          className="text-4xl mb-2 tracking-tight" 
          style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
        >
          Bloom'sday
        </h1>
        <p className="text-[#B8BCB0]" style={{ fontWeight: 300 }}>
          Welcome back to your floral paradise
        </p>
      </div>

      {/* Sign In Form */}
      <form onSubmit={handleSignIn} className="space-y-5 max-w-md mx-auto relative z-10">
        {/* Email Input */}
        <div className="space-y-2">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8BCB0]" />
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-12 h-14 rounded-full bg-white border border-[#E8E3DB] shadow-sm"
              required
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8BCB0]" />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-12 h-14 rounded-full bg-white border border-[#E8E3DB] shadow-sm"
              required
            />
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <button 
            type="button" 
            className="text-sm hover:underline"
            style={{ color: 'var(--accent-rose)' }}
          >
            Forgot Password?
          </button>
        </div>

        {/* Sign In Button */}
        <Button
          type="submit"
          className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
          style={{ border: 'none' }}
        >
          Sign In
        </Button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-[#E8E3DB]"></div>
          <span className="text-sm text-[#B8BCB0]">or continue with</span>
          <div className="flex-1 h-px bg-[#E8E3DB]"></div>
        </div>

        {/* Google Sign In */}
        <Button
          type="button"
          className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
          style={{ border: 'none' }}
          onClick={() => navigate('/home')}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </Button>

        {/* Sign Up Link */}
        <div className="text-center pt-6">
          <span className="text-[#B8BCB0] text-sm">Don't have an account? </span>
          <button 
            type="button" 
            className="hover:underline" 
            style={{ color: 'var(--accent-rose)' }}
            onClick={() => navigate('/home')}
          >
            Create an account
          </button>
        </div>
      </form>
    </div>
  );
}
