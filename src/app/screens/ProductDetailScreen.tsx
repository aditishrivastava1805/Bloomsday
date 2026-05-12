import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Star, Plus, Minus, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { flowers, featuredBouquets, hampers } from '../data/flowers';
import { useApp } from '../context/AppContext';
import { BackgroundFloralDecoration } from '../components/decorations/FloralDecorations';

export function ProductDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  // Find product in flowers, featured bouquets, or hampers
  const flower = flowers.find(f => f.id === id);
  const bouquet = featuredBouquets.find(b => b.id === id);
  const hamper = hampers.find(h => h.id === id);
  const product = flower || bouquet || hamper;

  if (!product) {
    return <div>Product not found</div>;
  }

  const handleAddToCart = () => {
    if (flower) {
      addToCart({
        id: `${flower.id}-${Date.now()}`,
        type: 'bouquet',
        flower,
        quantity,
        price: flower.price * quantity,
      });
    } else if (bouquet) {
      addToCart({
        id: `${bouquet.id}-${Date.now()}`,
        type: 'bouquet',
        flower: {
          id: bouquet.id,
          name: bouquet.name,
          price: bouquet.price,
          image: bouquet.image,
          category: 'featured',
          description: bouquet.description,
          rating: bouquet.rating,
        },
        quantity,
        price: bouquet.price * quantity,
      });
    } else if (hamper) {
      addToCart({
        id: `${hamper.id}-${Date.now()}`,
        type: 'bouquet',
        flower: {
          id: hamper.id,
          name: hamper.name,
          price: hamper.price,
          image: hamper.image,
          category: 'hamper',
          description: hamper.description,
          rating: hamper.rating,
        },
        quantity,
        price: hamper.price * quantity,
      });
    }
    navigate('/cart');
  };

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{ 
        fontFamily: 'var(--font-inter)',
        background: 'linear-gradient(to bottom, #FDFBF7 0%, #F5F1EB 100%)'
      }}
    >
      <BackgroundFloralDecoration />

      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-[#E8E3DB] px-6 py-4 flex items-center justify-between">
        <button onClick={() => navigate('/home')}>
          <ArrowLeft className="w-6 h-6" style={{ color: 'var(--charcoal)' }} />
        </button>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm border border-[#E8E3DB]"
        >
          <Heart 
            className={`w-5 h-5 ${isLiked ? 'fill-red-400 text-red-400' : 'text-[#B8BCB0]'}`}
          />
        </button>
      </div>

      {/* Product Image */}
      <div className="bg-white relative z-10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="px-6 py-6 space-y-6 pb-32 relative z-10">
        {/* Name and Rating */}
        <div>
          <h2 
            className="text-2xl mb-2" 
            style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
          >
            {product.name}
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating || 0)
                      ? 'fill-[#C9A69A] text-[#C9A69A]'
                      : 'text-[#E8E3DB]'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-[#B8BCB0]">
              {product.rating} ({Math.floor(Math.random() * 200 + 50)} reviews)
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#E8E3DB]/50">
          <p className="text-3xl" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--accent-rose)' }}>
            ₹{product.price}
          </p>
          <p className="text-sm text-[#B8BCB0] mt-1">
            {flower ? 'Per stem' : hamper ? 'Per hamper' : 'Per bouquet'}
          </p>
        </div>

        {/* Description */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#E8E3DB]/50">
          <h4 className="mb-2" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
            Description
          </h4>
          <p className="text-[#B8BCB0]">
            {product.description || 'A beautiful flower perfect for any occasion. Fresh, elegant, and long-lasting.'}
          </p>
        </div>

        {/* Care Instructions */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#E8E3DB]/50">
          <h4 className="mb-3" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
            Care Instructions
          </h4>
          <ul className="space-y-2 text-sm text-[#B8BCB0]">
            {hamper ? (
              <>
                <li>• Store in a cool, dry place</li>
                <li>• Handle with care to maintain quality</li>
                <li>• Keep away from direct heat sources</li>
                <li>• Best enjoyed fresh</li>
              </>
            ) : (
              <>
                <li>• Keep in fresh, clean water</li>
                <li>• Change water every 2-3 days</li>
                <li>• Trim stems at an angle</li>
                <li>• Keep away from direct sunlight</li>
              </>
            )}
          </ul>
        </div>

        {/* Delivery Info */}
        <div className="bg-gradient-to-br from-[#D4D8D4]/20 to-[#E8E3DB]/20 rounded-3xl p-5 border border-[#D4D8D4]/30">
          <p className="text-sm" style={{ color: 'var(--charcoal)' }}>
            🚚 <span className="font-medium">Free Delivery</span> on orders above ₹500
          </p>
          <p className="text-sm text-[#B8BCB0] mt-1">
            Estimated delivery: 2-3 hours
          </p>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-[#E8E3DB] px-6 py-4 z-10">
        <div className="flex items-center gap-4">
          {/* Quantity Selector */}
          <div className="flex items-center gap-3 bg-[#F5F1EB] rounded-full px-2 py-1">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-[#E8E3DB]"
            >
              <Minus className="w-4 h-4" style={{ color: 'var(--charcoal)' }} />
            </button>
            <span className="w-8 text-center" style={{ color: 'var(--charcoal)' }}>{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-[#E8E3DB]"
            >
              <Plus className="w-4 h-4" style={{ color: 'var(--charcoal)' }} />
            </button>
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={handleAddToCart}
            className="flex-1 h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
            style={{ border: 'none' }}
          >
            Add to Cart • ₹{product.price * quantity}
          </Button>
        </div>
      </div>
    </div>
  );
}