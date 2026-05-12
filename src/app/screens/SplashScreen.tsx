import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/signin');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden" 
      style={{ 
        background: 'linear-gradient(135deg, #F8E8EE 0%, #FDFBF7 50%, #E8E3DB 100%)',
        animation: 'gradient-shift 3s ease-in-out infinite alternate'
      }}
    >
      {/* Animated Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-20 right-10 w-96 h-96 rounded-full animate-float-slow"
          style={{ 
            background: 'radial-gradient(circle, rgba(201, 166, 154, 0.15) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }} 
        />
        <div 
          className="absolute bottom-20 left-10 w-64 h-64 rounded-full animate-float-delayed"
          style={{ 
            background: 'radial-gradient(circle, rgba(212, 216, 212, 0.15) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }} 
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full animate-pulse-soft"
          style={{ 
            background: 'radial-gradient(circle, rgba(212, 165, 154, 0.1) 0%, transparent 70%)',
            filter: 'blur(50px)'
          }} 
        />
      </div>

      {/* Main Content */}
      <div className="text-center space-y-8 animate-fade-in-up relative z-10">
        {/* Soft Floral Illustration */}
        <div className="flex items-center justify-center mb-6">
          <svg 
            width="120" 
            height="120" 
            viewBox="0 0 120 120" 
            className="animate-gentle-spin"
          >
            {/* Outer petals - Rose tones */}
            <ellipse 
              cx="60" cy="35" rx="18" ry="28" 
              fill="rgba(201, 166, 154, 0.3)"
              transform="rotate(0 60 60)" 
            />
            <ellipse 
              cx="60" cy="35" rx="18" ry="28" 
              fill="rgba(201, 166, 154, 0.35)"
              transform="rotate(45 60 60)" 
            />
            <ellipse 
              cx="60" cy="35" rx="18" ry="28" 
              fill="rgba(212, 165, 154, 0.3)"
              transform="rotate(90 60 60)" 
            />
            <ellipse 
              cx="60" cy="35" rx="18" ry="28" 
              fill="rgba(201, 166, 154, 0.35)"
              transform="rotate(135 60 60)" 
            />
            <ellipse 
              cx="60" cy="35" rx="18" ry="28" 
              fill="rgba(212, 165, 154, 0.4)"
              transform="rotate(180 60 60)" 
            />
            <ellipse 
              cx="60" cy="35" rx="18" ry="28" 
              fill="rgba(201, 166, 154, 0.3)"
              transform="rotate(225 60 60)" 
            />
            <ellipse 
              cx="60" cy="35" rx="18" ry="28" 
              fill="rgba(212, 165, 154, 0.35)"
              transform="rotate(270 60 60)" 
            />
            <ellipse 
              cx="60" cy="35" rx="18" ry="28" 
              fill="rgba(201, 166, 154, 0.4)"
              transform="rotate(315 60 60)" 
            />
            
            {/* Inner petals - lighter */}
            <ellipse 
              cx="60" cy="45" rx="12" ry="18" 
              fill="rgba(253, 251, 247, 0.8)"
              transform="rotate(22.5 60 60)" 
            />
            <ellipse 
              cx="60" cy="45" rx="12" ry="18" 
              fill="rgba(253, 251, 247, 0.9)"
              transform="rotate(67.5 60 60)" 
            />
            <ellipse 
              cx="60" cy="45" rx="12" ry="18" 
              fill="rgba(253, 251, 247, 0.8)"
              transform="rotate(112.5 60 60)" 
            />
            <ellipse 
              cx="60" cy="45" rx="12" ry="18" 
              fill="rgba(253, 251, 247, 0.9)"
              transform="rotate(157.5 60 60)" 
            />
            <ellipse 
              cx="60" cy="45" rx="12" ry="18" 
              fill="rgba(253, 251, 247, 0.8)"
              transform="rotate(202.5 60 60)" 
            />
            <ellipse 
              cx="60" cy="45" rx="12" ry="18" 
              fill="rgba(253, 251, 247, 0.9)"
              transform="rotate(247.5 60 60)" 
            />
            <ellipse 
              cx="60" cy="45" rx="12" ry="18" 
              fill="rgba(253, 251, 247, 0.8)"
              transform="rotate(292.5 60 60)" 
            />
            <ellipse 
              cx="60" cy="45" rx="12" ry="18" 
              fill="rgba(253, 251, 247, 0.9)"
              transform="rotate(337.5 60 60)" 
            />
            
            {/* Center */}
            <circle 
              cx="60" cy="60" r="12" 
              fill="rgba(212, 165, 154, 0.6)" 
            />
            <circle 
              cx="60" cy="60" r="8" 
              fill="rgba(201, 166, 154, 0.8)" 
            />
            
            {/* Small accent dots */}
            <circle cx="58" cy="58" r="1.5" fill="rgba(253, 251, 247, 0.9)" />
            <circle cx="62" cy="58" r="1.5" fill="rgba(253, 251, 247, 0.9)" />
            <circle cx="60" cy="62" r="1.5" fill="rgba(253, 251, 247, 0.9)" />
            <circle cx="57" cy="61" r="1" fill="rgba(253, 251, 247, 0.7)" />
            <circle cx="63" cy="61" r="1" fill="rgba(253, 251, 247, 0.7)" />
          </svg>
        </div>
        
        {/* App Name */}
        <div className="space-y-2">
          <h1 
            className="text-6xl tracking-tight animate-fade-in" 
            style={{ 
              fontFamily: 'var(--font-cormorant)', 
              color: 'var(--charcoal)',
              fontWeight: 400,
              letterSpacing: '-0.02em'
            }}
          >
            Bloom'sday
          </h1>
          
          {/* Decorative underline */}
          <div className="flex items-center justify-center gap-2">
            <div 
              className="w-8 h-[1px] animate-expand-left" 
              style={{ background: 'var(--accent-rose)' }} 
            />
            <svg width="8" height="8" viewBox="0 0 8 8" className="animate-pulse-soft">
              <circle cx="4" cy="4" r="3" fill="var(--accent-rose)" />
            </svg>
            <div 
              className="w-8 h-[1px] animate-expand-right" 
              style={{ background: 'var(--accent-rose)' }} 
            />
          </div>
        </div>
        
        {/* Tagline */}
        <p 
          className="text-[#B8BCB0] max-w-xs mx-auto leading-relaxed animate-fade-in-delayed" 
          style={{ 
            fontFamily: 'var(--font-inter)', 
            fontWeight: 300,
            fontSize: '1rem',
            lineHeight: '1.6'
          }}
        >
          Create beautiful bouquets
          <br />
          for every moment
        </p>
        
        {/* Loading indicator */}
        <div className="flex items-center justify-center gap-1.5 pt-8 animate-fade-in-delayed">
          <div 
            className="w-1.5 h-1.5 rounded-full animate-bounce-1"
            style={{ background: 'var(--accent-rose)' }}
          />
          <div 
            className="w-1.5 h-1.5 rounded-full animate-bounce-2"
            style={{ background: 'var(--accent-rose)' }}
          />
          <div 
            className="w-1.5 h-1.5 rounded-full animate-bounce-3"
            style={{ background: 'var(--accent-rose)' }}
          />
        </div>
      </div>

      {/* Add custom animations to the document */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fade-in-delayed {
          0% { opacity: 0; }
          50% { opacity: 0; }
          100% { opacity: 1; }
        }

        @keyframes gentle-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }

        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(-10px); }
        }

        @keyframes pulse-soft {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }

        @keyframes expand-left {
          from { width: 0; }
          to { width: 2rem; }
        }

        @keyframes expand-right {
          from { width: 0; }
          to { width: 2rem; }
        }

        @keyframes bounce-1 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        @keyframes bounce-2 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        @keyframes bounce-3 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 1.5s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fade-in-delayed 2s ease-out;
        }

        .animate-gentle-spin {
          animation: gentle-spin 20s linear infinite;
        }

        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 6s ease-in-out infinite;
          animation-delay: 1s;
        }

        .animate-pulse-soft {
          animation: pulse-soft 3s ease-in-out infinite;
        }

        .animate-expand-left {
          animation: expand-left 1s ease-out 0.5s both;
        }

        .animate-expand-right {
          animation: expand-right 1s ease-out 0.5s both;
        }

        .animate-bounce-1 {
          animation: bounce-1 1.2s ease-in-out infinite;
        }

        .animate-bounce-2 {
          animation: bounce-2 1.2s ease-in-out infinite;
          animation-delay: 0.2s;
        }

        .animate-bounce-3 {
          animation: bounce-3 1.2s ease-in-out infinite;
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  );
}
