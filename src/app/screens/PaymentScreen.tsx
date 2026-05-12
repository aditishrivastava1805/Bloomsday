import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Smartphone, Building2, Wallet, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useApp } from '../context/AppContext';

type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';

export function PaymentScreen() {
  const navigate = useNavigate();
  const { cart } = useApp();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('upi');

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + deliveryFee;

  const handlePayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      navigate('/order-confirmation');
    }, 1500);
  };

  const paymentMethods = [
    {
      id: 'upi' as PaymentMethod,
      name: 'UPI',
      icon: <Smartphone className="w-6 h-6" />,
      description: 'Pay using UPI apps',
    },
    {
      id: 'card' as PaymentMethod,
      name: 'Credit / Debit Card',
      icon: <CreditCard className="w-6 h-6" />,
      description: 'Visa, Mastercard, Amex',
    },
    {
      id: 'netbanking' as PaymentMethod,
      name: 'Net Banking',
      icon: <Building2 className="w-6 h-6" />,
      description: 'All major banks',
    },
    {
      id: 'cod' as PaymentMethod,
      name: 'Cash on Delivery',
      icon: <Wallet className="w-6 h-6" />,
      description: 'Pay when you receive',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF6F0]" style={{ fontFamily: 'var(--font-poppins)' }}>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white shadow-sm px-6 py-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/address')}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2>Payment</h2>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6 pb-32">
        {/* Order Amount */}
        <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
          <p className="text-gray-600 mb-2">Amount to Pay</p>
          <p className="text-4xl text-pink-600">₹{total}</p>
        </div>

        {/* Payment Methods */}
        <div className="space-y-3">
          <h3>Select Payment Method</h3>
          
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all ${
                selectedMethod === method.id ? 'ring-2 ring-pink-400' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  selectedMethod === method.id ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-600'
                }`}>
                  {method.icon}
                </div>
                <div className="flex-1 text-left">
                  <p className="mb-1">{method.name}</p>
                  <p className="text-sm text-gray-500">{method.description}</p>
                </div>
                {selectedMethod === method.id && (
                  <div className="w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* UPI Details */}
        {selectedMethod === 'upi' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
            <h4>Enter UPI ID</h4>
            <input
              type="text"
              placeholder="yourname@upi"
              className="w-full h-12 px-4 rounded-xl border border-gray-200"
            />
            <p className="text-xs text-gray-500">
              You will receive a payment request on your UPI app
            </p>
          </div>
        )}

        {/* Card Details */}
        {selectedMethod === 'card' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
            <h4>Enter Card Details</h4>
            <input
              type="text"
              placeholder="Card Number"
              className="w-full h-12 px-4 rounded-xl border border-gray-200"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="MM/YY"
                className="h-12 px-4 rounded-xl border border-gray-200"
              />
              <input
                type="text"
                placeholder="CVV"
                className="h-12 px-4 rounded-xl border border-gray-200"
              />
            </div>
          </div>
        )}

        {/* Net Banking Details */}
        {selectedMethod === 'netbanking' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h4 className="mb-3">Select Your Bank</h4>
            <div className="space-y-2">
              {['SBI', 'HDFC', 'ICICI', 'Axis Bank'].map((bank) => (
                <button
                  key={bank}
                  className="w-full h-12 px-4 rounded-xl border border-gray-200 hover:border-pink-300 text-left"
                >
                  {bank}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* COD Info */}
        {selectedMethod === 'cod' && (
          <div className="bg-gradient-to-r from-amber-50 to-yellow-100 rounded-2xl p-4">
            <p className="text-sm">
              💰 Please keep exact change of ₹{total} ready for delivery
            </p>
          </div>
        )}

        {/* Security Info */}
        <div className="bg-gradient-to-r from-green-50 to-sage-100 rounded-2xl p-4">
          <p className="text-sm text-gray-700">
            🔒 Your payment information is encrypted and secure
          </p>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t px-6 py-6">
        <Button
          onClick={handlePayment}
          className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
          style={{ border: 'none' }}
        >
          {selectedMethod === 'cod' ? 'Place Order' : `Pay ₹${total}`}
        </Button>
      </div>
    </div>
  );
}
