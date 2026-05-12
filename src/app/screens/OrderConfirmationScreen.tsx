import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Home, Package } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useApp } from '../context/AppContext';

export function OrderConfirmationScreen() {
  const navigate = useNavigate();
  const { clearCart } = useApp();
  
  const orderId = `BLD${Math.floor(Math.random() * 1000000)}`;
  const deliveryTime = new Date(Date.now() + 2.5 * 60 * 60 * 1000).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  useEffect(() => {
    // Clear cart after successful order
    clearCart();
  }, [clearCart]);

  return (
    <div 
      className="min-h-screen px-6 py-8 flex flex-col items-center justify-center"
     style={{ 
  background: '#e6cbc3',
  fontFamily: 'var(--font-poppins)'
}}
    >
      {/* Success Animation */}
      <div className="text-center space-y-6 max-w-md">
        {/* Checkmark */}
        <div className="flex justify-center mb-6 animate-bounce">
          <CheckCircle2 className="w-24 h-24 text-green-500" strokeWidth={1.5} />
        </div>

        {/* Floral Illustration */}
        <div className="flex justify-center mb-4">
          <img 
            src="https://images.unsplash.com/photo-1584441111350-e077037377be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yYWwlMjBpbGx1c3RyYXRpb24lMjB3YXRlcmNvbG9yJTIwcGFzdGVsfGVufDF8fHx8MTc3MzY4NDM2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Floral celebration"
            className="w-40 h-40 object-cover rounded-full opacity-80"
          />
        </div>

        {/* Success Message */}
        <div className="space-y-3">
          <h2 className="text-3xl" style={{ fontFamily: 'var(--font-playfair)' }}>
            Order Confirmed!
          </h2>
          <p className="text-lg text-gray-700">
            Your flowers are on the way
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg space-y-4 text-left">
          <div className="flex items-center justify-between pb-3 border-b">
            <span className="text-gray-600">Order ID</span>
            <span className="font-mono">{orderId}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Estimated Delivery</span>
            <div className="text-right">
              <p className="font-medium">Today</p>
              <p className="text-sm text-gray-500">{deliveryTime}</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-sage-100 rounded-xl p-3 text-sm">
            <p className="text-gray-700">
              🚚 Your order will be delivered fresh and beautifully packaged
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-6 w-full">
          <Button
            onClick={() => navigate('/track-order')}
            className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
            style={{ border: 'none' }}
          >
            <Package className="w-5 h-5 mr-2" />
            Track Order
          </Button>
          
          <Button
            onClick={() => navigate('/home')}
            className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
            style={{ border: 'none' }}
          >
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
        </div>

        {/* Thank You Message */}
        <div className="pt-4">
          <p className="text-sm text-gray-500">
            Thank you for choosing Bloom'sday! 🌸
          </p>
        </div>
      </div>
    </div>
  );
}
