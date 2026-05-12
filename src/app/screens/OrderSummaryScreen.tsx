// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { ArrowLeft, Package } from 'lucide-react';
// import { Button } from '../components/ui/button';
// import { useApp } from '../context/AppContext';
// import { flowers, offers } from '../data/flowers';

// export function OrderSummaryScreen() {
//   const navigate = useNavigate();
//   const { cart } = useApp();

//   const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
//   const deliveryFee = subtotal > 500 ? 0 : 50;
//   const total = subtotal + deliveryFee;

//   return (
//     <div 
//       className="min-h-screen relative overflow-hidden"
//       style={{ 
//         fontFamily: 'var(--font-inter)',
//         background: 'linear-gradient(to bottom, #FDFBF7 0%, #F5F1EB 100%)'
//       }}
//     >
//       {/* Subtle Background Decoration */}
//       <div className="fixed inset-0 pointer-events-none opacity-5">
//         <div className="absolute top-20 right-10 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, #C9A69A 0%, transparent 70%)' }} />
//         <div className="absolute bottom-40 left-10 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #D4D8D4 0%, transparent 70%)' }} />
//       </div>

//       {/* Header */}
//       <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-[#E8E3DB] px-6 py-4">
//         <div className="flex items-center gap-3">
//           <button onClick={() => navigate('/cart')}>
//             <ArrowLeft className="w-6 h-6" style={{ color: 'var(--charcoal)' }} />
//           </button>
//           <h2 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
//             Order Summary
//           </h2>
//         </div>
//       </div>

//       <div className="px-6 py-6 space-y-6 pb-32 relative z-10">
//         {/* Special Offers */}
//         <div className="space-y-3">
//           <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
//             Available Offers
//           </h3>
//           <div className="space-y-3">
//             {offers.map((offer) => (
//               <div
//                 key={offer.id}
//                 className="bg-gradient-to-br from-[#C9A69A]/10 to-[#D4A59A]/10 border border-[#C9A69A]/20 p-4 rounded-2xl"
//               >
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm mb-1" style={{ color: 'var(--charcoal)' }}>
//                       {offer.title}
//                     </p>
//                     <p className="text-xs text-[#B8BCB0]">Limited time offer</p>
//                   </div>
//                   <div className="bg-white px-3 py-1.5 rounded-full border border-[#C9A69A]/30">
//                     <span className="text-sm" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--accent-rose)' }}>
//                       {offer.discount}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Order Items */}
//         <div className="space-y-3">
//           <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
//             Items
//           </h3>
//           {cart.map((item) => {
//             // Custom bouquet - show full details
//             if (item.type === 'custom' && item.customBouquet) {
//               const bouquet = item.customBouquet;
//               const totalStems = bouquet.items.reduce((sum, bi) => sum + bi.quantity, 0);
              
//               return (
//                 <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-[#E8E3DB]/50">
//                   {/* Header */}
//                   <div className="flex items-center gap-2 mb-3">
//                     <Package className="w-5 h-5" style={{ color: 'var(--accent-rose)' }} />
//                     <h4 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
//                       Custom Bouquet
//                     </h4>
//                   </div>

//                   {/* Flowers */}
//                   <div className="space-y-2 mb-3">
//                     {bouquet.items.map((bi) => {
//                       const flower = flowers.find(f => f.id === bi.flowerId);
//                       if (!flower) return null;
//                       return (
//                         <div key={bi.flowerId} className="flex items-center gap-3">
//                           <img 
//                             src={flower.image} 
//                             alt={flower.name}
//                             className="w-12 h-12 object-cover rounded-lg"
//                           />
//                           <div className="flex-1">
//                             <p className="text-sm" style={{ color: 'var(--charcoal)' }}>
//                               {flower.name}
//                             </p>
//                             <p className="text-xs text-[#B8BCB0]">
//                               {bi.quantity} stems × ₹{flower.price}
//                             </p>
//                           </div>
//                           <p className="text-sm" style={{ color: 'var(--accent-rose)' }}>
//                             ₹{bi.quantity * flower.price}
//                           </p>
//                         </div>
//                       );
//                     })}
//                   </div>

//                   {/* Wrapping & Total */}
//                   <div className="pt-3 border-t border-[#E8E3DB] space-y-2">
//                     {bouquet.wrapping && (
//                       <div className="flex items-center justify-between text-sm">
//                         <span className="text-[#B8BCB0]">Wrapping ({bouquet.wrapping.name})</span>
//                         <span className="text-[#B8BCB0]">
//                           {bouquet.wrapping.price === 0 ? 'Free' : `₹${bouquet.wrapping.price}`}
//                         </span>
//                       </div>
//                     )}
//                     <div className="flex items-center justify-between text-sm">
//                       <span className="text-[#B8BCB0]">Total stems</span>
//                       <span className="text-[#B8BCB0]">{totalStems}</span>
//                     </div>
//                     <div className="flex items-center justify-between pt-2 border-t border-[#E8E3DB]">
//                       <span style={{ color: 'var(--charcoal)' }}>Bouquet Total</span>
//                       <span 
//                         className="text-lg" 
//                         style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--accent-rose)' }}
//                       >
//                         ₹{item.price}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }

//             // Regular bouquet/flower
//             const flowerData = item.flower;
            
//             return (
//               <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-[#E8E3DB]/50">
//                 <div className="flex gap-3">
//                   <img
//                     src={flowerData?.image || ''}
//                     alt={flowerData?.name || 'Bouquet'}
//                     className="w-16 h-16 object-cover rounded-xl"
//                   />
//                   <div className="flex-1">
//                     <p className="mb-1" style={{ color: 'var(--charcoal)' }}>
//                       {flowerData?.name || 'Bouquet'}
//                     </p>
//                     <p className="text-sm text-[#B8BCB0]">Qty: {item.quantity}</p>
//                   </div>
//                   <p style={{ color: 'var(--accent-rose)', fontFamily: 'var(--font-cormorant)' }}>
//                     ₹{item.price}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Price Breakdown */}
//         <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E8E3DB]/50 space-y-3">
//           <h4 className="mb-3" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
//             Price Details
//           </h4>
          
//           <div className="flex items-center justify-between text-[#B8BCB0]">
//             <span>Subtotal</span>
//             <span>₹{subtotal}</span>
//           </div>
          
//           <div className="flex items-center justify-between text-[#B8BCB0]">
//             <span>Delivery Fee</span>
//             <span className={deliveryFee === 0 ? 'text-green-600' : ''}>
//               {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
//             </span>
//           </div>
          
//           <div className="h-px bg-[#E8E3DB] my-2"></div>
          
//           <div className="flex items-center justify-between">
//             <span style={{ color: 'var(--charcoal)' }}>Total Amount</span>
//             <span className="text-2xl" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--accent-rose)' }}>
//               ₹{total}
//             </span>
//           </div>
//         </div>

//         {/* Delivery Info */}
//         <div className="bg-gradient-to-br from-[#D4D8D4]/20 to-[#E8E3DB]/20 rounded-2xl p-4 border border-[#D4D8D4]/30">
//           <h4 className="mb-2" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
//             Delivery Information
//           </h4>
//           <p className="text-sm text-[#B8BCB0]">
//             🚚 Estimated delivery: 2-3 hours
//           </p>
//           <p className="text-sm text-[#B8BCB0]">
//             📦 Fresh flowers, carefully packaged
//           </p>
//         </div>

//         {/* Message Card Option */}
//         <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E8E3DB]/50">
//           <h4 className="mb-2" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
//             Add a Message Card (Optional)
//           </h4>
//           <textarea
//             className="w-full p-3 border border-[#E8E3DB] rounded-xl resize-none"
//             placeholder="Write a special message..."
//             rows={3}
//             style={{ fontFamily: 'var(--font-inter)' }}
//           />
//         </div>
//       </div>

//       {/* Bottom Action */}
//       <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-[#E8E3DB] px-6 py-6">
//         <Button
//           onClick={() => navigate('/address')}
//           className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
//           style={{ border: 'none' }}
//         >
//           Proceed to Address
//         </Button>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { useApp } from "../context/AppContext";

export function OrderSummaryScreen() {
  const navigate = useNavigate();
  const { cart } = useApp();

  const subtotal = cart?.reduce((acc: number, item: any) => acc + item.price, 0) || 270;
  const delivery = 50;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen bg-[#FFF6F0] px-6 py-6 pb-32">

      {/* Header */}
      <h2 className="text-xl mb-6">Order Summary</h2>

      {/* Cart Items */}
      <div className="bg-white rounded-2xl p-4 shadow-sm mb-6 space-y-2">
        {cart && cart.length > 0 ? (
          cart.map((item: any, index: number) => (
            <div key={index} className="flex justify-between">
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No items in cart</p>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>

        <div className="flex justify-between text-gray-500">
          <span>Delivery Fee</span>
          <span>₹{delivery}</span>
        </div>

        <div className="border-t pt-3 flex justify-between font-medium">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t px-6 py-6">
        <Button
          type="button"
          onClick={() => navigate("/address")}
          className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
        >
          Proceed to Address
        </Button>
      </div>
    </div>
  );
}
