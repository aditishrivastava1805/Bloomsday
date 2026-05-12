import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle, Home } from 'lucide-react';
import { Button } from '../components/ui/button';

export function TrackOrderScreen() {
  const navigate = useNavigate();
  
  const orderId = `BLD${Math.floor(Math.random() * 1000000)}`;
  const steps = [
    { status: 'completed', title: 'Order Placed', time: '10:30 AM', description: 'Your order has been confirmed' },
    { status: 'completed', title: 'Preparing Bouquet', time: '10:45 AM', description: 'Our florist is preparing your bouquet' },
    { status: 'active', title: 'Out for Delivery', time: '11:20 AM', description: 'Your flowers are on the way' },
    { status: 'pending', title: 'Delivered', time: 'Est. 12:30 PM', description: 'Flowers will be delivered soon' },
  ];

  return (
    <div className="min-h-screen bg-[#FFF6F0]" style={{ fontFamily: 'var(--font-poppins)' }}>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white shadow-sm px-6 py-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/home')}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2>Track Order</h2>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Order Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Order ID</p>
              <p className="font-mono">{orderId}</p>
            </div>
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
              On the way
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-sage-100 rounded-xl p-3">
            <p className="text-sm text-gray-700">
              🚚 Expected delivery: Today by 12:30 PM
            </p>
          </div>
        </div>

        {/* Tracking Steps */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="mb-6">Order Status</h3>
          
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                {/* Icon */}
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step.status === 'completed' 
                      ? 'bg-green-500' 
                      : step.status === 'active'
                      ? 'bg-pink-500'
                      : 'bg-gray-200'
                  }`}>
                    {step.status === 'completed' ? (
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    ) : (
                      <Circle className={`w-6 h-6 ${step.status === 'active' ? 'text-white' : 'text-gray-400'}`} />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-0.5 h-12 ${
                      step.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
                
                {/* Content */}
                <div className="flex-1 pb-6">
                  <div className="flex items-start justify-between mb-1">
                    <p className={
                      step.status === 'completed' || step.status === 'active'
                        ? 'font-medium'
                        : 'text-gray-500'
                    }>
                      {step.title}
                    </p>
                    <span className="text-sm text-gray-500">{step.time}</span>
                  </div>
                  <p className="text-sm text-gray-500">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Person (Mock) */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h4 className="mb-4">Delivery Partner</h4>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
              <span className="text-lg">🚴</span>
            </div>
            <div className="flex-1">
              <p className="mb-1">Rahul Sharma</p>
              <p className="text-sm text-gray-500">Delivery Partner</p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="rounded-xl border-pink-300 text-pink-600 hover:bg-pink-50"
            >
              Call
            </Button>
          </div>
        </div>

        {/* Back to Home */}
        <Button
          onClick={() => navigate('/home')}
          className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
          style={{ border: 'none' }}
        >
          <Home className="w-5 h-5 mr-2" />
          Back to Home
        </Button>
      </div>
    </div>
  );
}
