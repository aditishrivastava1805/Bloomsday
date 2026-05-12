import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus, Edit3, Package } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useApp } from '../context/AppContext';
import { flowers } from '../data/flowers';

export function CartScreen() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div 
        className="min-h-screen relative overflow-hidden" 
        style={{ 
          fontFamily: 'var(--font-inter)',
          background: 'linear-gradient(to bottom, #FDFBF7 0%, #F5F1EB 100%)'
        }}
      >
        {/* Subtle Background Decoration */}
        <div className="fixed inset-0 pointer-events-none opacity-5">
          <div className="absolute top-20 right-10 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, #C9A69A 0%, transparent 70%)' }} />
        </div>

        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-[#E8E3DB] px-6 py-4">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/home')}>
              <ArrowLeft className="w-6 h-6" style={{ color: 'var(--charcoal)' }} />
            </button>
            <h2 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
              Shopping Cart
            </h2>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-center px-6 py-20 relative z-10">
          <div className="w-32 h-32 mb-6 rounded-full border-2 border-[#E8E3DB] flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-16 h-16 text-[#B8BCB0]">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </div>
          <h3 
            className="mb-2" 
            style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
          >
            Your cart is empty
          </h3>
          <p className="text-[#B8BCB0] text-center mb-6">
            Add some beautiful flowers to your cart
          </p>
          <Button
            onClick={() => navigate('/home')}
            className="rounded-full text-white px-8 h-12"
            style={{ background: 'var(--charcoal)' }}
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen relative overflow-hidden" 
      style={{ 
        fontFamily: 'var(--font-inter)',
        background: 'linear-gradient(to bottom, #FDFBF7 0%, #F5F1EB 100%)'
      }}
    >
      {/* Subtle Background Decoration */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, #C9A69A 0%, transparent 70%)' }} />
        <div className="absolute bottom-40 left-10 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #D4D8D4 0%, transparent 70%)' }} />
      </div>

      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-[#E8E3DB] px-6 py-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/home')}>
            <ArrowLeft className="w-6 h-6" style={{ color: 'var(--charcoal)' }} />
          </button>
          <h2 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
            Shopping Cart
          </h2>
          <span className="ml-auto text-sm text-[#B8BCB0]">
            {cart.length} {cart.length === 1 ? 'item' : 'items'}
          </span>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4 pb-40 relative z-10">
        {/* Cart Items */}
        {cart.map((item) => {
          // Custom bouquet
          if (item.type === 'custom' && item.customBouquet) {
            const bouquet = item.customBouquet;
            const totalStems = bouquet.items.reduce((sum, bi) => sum + bi.quantity, 0);
            
            return (
              <div key={item.id} className="bg-white rounded-3xl p-5 shadow-sm border border-[#E8E3DB]/50">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Package className="w-5 h-5" style={{ color: 'var(--accent-rose)' }} />
                    <h4 
                      style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)', fontSize: '1.125rem' }}
                    >
                      Custom Bouquet
                    </h4>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-500"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Bouquet Details */}
                <div className="space-y-3 mb-4">
                  {/* Flower Grid Preview */}
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {bouquet.items.slice(0, 4).map((bi) => {
                      const flower = flowers.find(f => f.id === bi.flowerId);
                      if (!flower) return null;
                      return (
                        <div key={bi.flowerId} className="relative">
                          <img 
                            src={flower.image} 
                            alt={flower.name}
                            className="w-full h-16 object-cover rounded-lg"
                          />
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#C9A69A] rounded-full flex items-center justify-center text-white text-xs">
                            {bi.quantity}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Flower List */}
                  <div className="bg-[#F5F1EB]/50 rounded-2xl p-3 space-y-2">
                    <p className="text-xs text-[#B8BCB0] mb-2">Bouquet Composition:</p>
                    {bouquet.items.map((bi) => {
                      const flower = flowers.find(f => f.id === bi.flowerId);
                      if (!flower) return null;
                      return (
                        <div key={bi.flowerId} className="flex items-center justify-between text-sm">
                          <span style={{ color: 'var(--charcoal)' }}>{flower.name}</span>
                          <span className="text-[#B8BCB0]">{bi.quantity} stems</span>
                        </div>
                      );
                    })}
                    
                    {/* Wrapping */}
                    {bouquet.wrapping && (
                      <div className="pt-2 mt-2 border-t border-[#E8E3DB]">
                        <div className="flex items-center justify-between text-sm">
                          <span style={{ color: 'var(--charcoal)' }}>
                            Wrapping: {bouquet.wrapping.name}
                          </span>
                          <span className="text-[#B8BCB0]">
                            {bouquet.wrapping.price === 0 ? 'Free' : `₹${bouquet.wrapping.price}`}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Total stems */}
                    <div className="pt-2 border-t border-[#E8E3DB]">
                      <div className="flex items-center justify-between text-sm">
                        <span style={{ color: 'var(--charcoal)' }}>Total stems</span>
                        <span className="text-[#B8BCB0]">{totalStems}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-[#E8E3DB]">
                  <button
                    onClick={() => navigate('/bouquet-builder')}
                    className="flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-[#F5F1EB] hover:bg-[#E8E3DB]"
                    style={{ color: 'var(--charcoal)' }}
                  >
                    <Edit3 className="w-4 h-4" />
                    Edit Bouquet
                  </button>
                  
                  <p 
                    className="text-xl" 
                    style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--accent-rose)' }}
                  >
                    ₹{item.price}
                  </p>
                </div>
              </div>
            );
          }

          // Regular bouquet/flower
          const flowerData = item.flower;
          
          return (
            <div key={item.id} className="bg-white rounded-3xl p-4 shadow-sm border border-[#E8E3DB]/50">
              <div className="flex gap-4">
                {/* Image */}
                <img
                  src={flowerData?.image || ''}
                  alt={flowerData?.name || 'Bouquet'}
                  className="w-24 h-24 object-cover rounded-2xl"
                />
                
                {/* Details */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 
                        className="mb-1" 
                        style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
                      >
                        {flowerData?.name || 'Bouquet'}
                      </h4>
                      <p className="text-sm text-[#B8BCB0]">
                        ₹{flowerData?.price}/each
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-500"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 bg-[#F5F1EB] rounded-full px-2 py-1">
                      <button
                        onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="w-7 h-7 rounded-full bg-white flex items-center justify-center border border-[#E8E3DB]"
                      >
                        <Minus className="w-3 h-3" style={{ color: 'var(--charcoal)' }} />
                      </button>
                      <span className="w-6 text-center text-sm" style={{ color: 'var(--charcoal)' }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-white flex items-center justify-center border border-[#E8E3DB]"
                      >
                        <Plus className="w-3 h-3" style={{ color: 'var(--charcoal)' }} />
                      </button>
                    </div>
                    
                    {/* Price */}
                    <p 
                      className="text-lg" 
                      style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--accent-rose)' }}
                    >
                      ₹{item.price}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Price Summary */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-[#E8E3DB] px-6 py-6">
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between text-[#B8BCB0]">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="flex items-center justify-between text-[#B8BCB0]">
            <span>Delivery Fee</span>
            <span className={deliveryFee === 0 ? 'text-green-600' : ''}>
              {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
            </span>
          </div>
          {subtotal < 500 && deliveryFee > 0 && (
            <p className="text-xs text-[#B8BCB0]">
              Add ₹{500 - subtotal} more for free delivery
            </p>
          )}
          <div className="h-px bg-[#E8E3DB]"></div>
          <div className="flex items-center justify-between">
            <span style={{ color: 'var(--charcoal)' }}>Total</span>
            <span 
              className="text-2xl" 
              style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--accent-rose)' }}
            >
              ₹{total}
            </span>
          </div>
        </div>
        
        <Button
          onClick={() => navigate('/order-summary')}
          className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
          style={{ border: 'none' }}
        >
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
}
