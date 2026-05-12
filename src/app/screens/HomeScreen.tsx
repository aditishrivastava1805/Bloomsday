import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Star, Plus, Sparkles, Flower2, Gift, Tag, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { flowers, featuredBouquets, hampers } from '../data/flowers';
import { useApp } from '../context/AppContext';

export function HomeScreen() {
  const navigate = useNavigate();
  const { cart, addToCart } = useApp();
  const [activeTab, setActiveTab] = useState<'bouquets' | 'custom' | 'sale' | 'gifts'>('bouquets');
  const [likedBouquets, setLikedBouquets] = useState<Set<string>>(new Set());
  
  const categories = flowers.filter(f => f.category === 'popular').slice(0, 6);
  const bouquetItems = featuredBouquets.filter(b => b.category === 'bouquet');
  const giftItems = featuredBouquets.filter(b => b.category === 'gift');
  const saleItems = featuredBouquets.slice(0, 4);

  const toggleLike = (id: string) => {
    const newLiked = new Set(likedBouquets);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLikedBouquets(newLiked);
  };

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
        <div className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full" style={{ background: 'radial-gradient(circle, #E8E3DB 0%, transparent 70%)' }} />
      </div>

      {/* Top App Bar */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-[#E8E3DB] px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 
            className="text-2xl tracking-tight"
            style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
          >
            Bloom'sday
          </h1>
          <button 
            className="relative"
            onClick={() => navigate('/cart')}
          >
            <ShoppingCart className="w-6 h-6" style={{ color: 'var(--charcoal)' }} />
            {cart.length > 0 && (
              <Badge className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center p-0 text-white text-xs" style={{ background: 'var(--accent-rose)' }}>
                {cart.length}
              </Badge>
            )}
          </button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-8 pb-32 relative z-10">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8BCB0]" />
          <Input
            placeholder="Search for flowers..."
            className="pl-12 h-12 rounded-full bg-white border border-[#E8E3DB] shadow-sm"
            style={{ fontFamily: 'var(--font-inter)' }}
          />
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setActiveTab('bouquets')}
            className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-all ${
              activeTab === 'bouquets' 
                ? 'bg-[#4A4A48] text-white shadow-md' 
                : 'bg-white border border-[#E8E3DB] text-[#4A4A48]'
            }`}
          >
            <Flower2 className="w-4 h-4" />
            <span className="text-sm">Bouquets</span>
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-all ${
              activeTab === 'custom' 
                ? 'bg-[#4A4A48] text-white shadow-md' 
                : 'bg-white border border-[#E8E3DB] text-[#4A4A48]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Custom Build</span>
          </button>
          <button
            onClick={() => setActiveTab('sale')}
            className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-all ${
              activeTab === 'sale' 
                ? 'bg-[#4A4A48] text-white shadow-md' 
                : 'bg-white border border-[#E8E3DB] text-[#4A4A48]'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span className="text-sm">Sale</span>
          </button>
          <button
            onClick={() => setActiveTab('gifts')}
            className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-all ${
              activeTab === 'gifts' 
                ? 'bg-[#4A4A48] text-white shadow-md' 
                : 'bg-white border border-[#E8E3DB] text-[#4A4A48]'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span className="text-sm">Gifts & Hampers</span>
          </button>
        </div>

        {/* Bouquets Tab Content */}
        {activeTab === 'bouquets' && (
          <>
            <div className="space-y-4">
              <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
                Curated Collections
              </h3>
              <div className="space-y-4">
                {bouquetItems.map((bouquet) => (
                  <div
                    key={bouquet.id}
                    className="bg-white rounded-3xl shadow-sm overflow-hidden border border-[#E8E3DB]/50 cursor-pointer"
                    onClick={() => navigate(`/product/${bouquet.id}`)}
                  >
                    <div className="relative">
                      <img
                        src={bouquet.image}
                        alt={bouquet.name}
                        className="w-full h-56 object-cover"
                      />
                      <button
                        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(bouquet.id);
                        }}
                      >
                        <Heart 
                          className={`w-5 h-5 ${likedBouquets.has(bouquet.id) ? 'fill-red-400 text-red-400' : 'text-[#B8BCB0]'}`}
                        />
                      </button>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 
                            className="mb-1 text-lg" 
                            style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
                          >
                            {bouquet.name}
                          </h4>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-[#C9A69A] text-[#C9A69A]" />
                            <span className="text-sm text-[#B8BCB0]">{bouquet.rating}</span>
                          </div>
                        </div>
                        <p className="text-lg" style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--accent-rose)' }}>
                          ₹{bouquet.price}
                        </p>
                      </div>
                      <p className="text-sm text-[#B8BCB0] mb-4" style={{ fontFamily: 'var(--font-inter)' }}>
                        {bouquet.description}
                      </p>
                      <Button
                        className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg transition-all"
                        style={{ border: 'none' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart({
                            id: `${bouquet.id}-${Date.now()}`,
                            type: 'bouquet',
                            flower: {
                              id: bouquet.id,
                              name: bouquet.name,
                              price: bouquet.price,
                              image: bouquet.image,
                              category: 'bouquet',
                              description: bouquet.description,
                              rating: bouquet.rating,
                            },
                            quantity: 1,
                            price: bouquet.price,
                          });
                          navigate('/cart');
                        }}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Flower Categories */}
            <div className="space-y-4 pt-4">
              <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
                Shop by Flower
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {categories.map((flower) => (
                  <button
                    key={flower.id}
                    onClick={() => navigate(`/product/${flower.id}`)}
                    className="bg-white rounded-2xl p-3 shadow-sm hover:shadow-md transition-all border border-[#E8E3DB]/50"
                  >
                    <img
                      src={flower.image}
                      alt={flower.name}
                      className="w-full h-20 object-cover rounded-xl mb-2"
                    />
                    <p className="text-sm text-center" style={{ color: 'var(--charcoal)' }}>
                      {flower.name}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Custom Build Tab Content */}
        {activeTab === 'custom' && (
          <div className="space-y-6">
            <div 
              className="bg-gradient-to-br from-white to-[#F5F1EB] rounded-3xl p-8 border border-[#E8E3DB]/50 shadow-sm"
            >
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#E8E3DB] flex items-center justify-center">
                  <Sparkles className="w-8 h-8" style={{ color: 'var(--charcoal)' }} />
                </div>
                <h3 
                  className="text-2xl" 
                  style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
                >
                  Create Your Perfect Bouquet
                </h3>
                <p className="text-[#B8BCB0]" style={{ fontFamily: 'var(--font-inter)' }}>
                  Choose your favorite flowers, colors, and create a personalized arrangement
                </p>
                <Button
                  className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg shadow-md mt-6"
                  style={{ border: 'none' }}
                  onClick={() => navigate('/bouquet-builder')}
                >
                  Start Building
                </Button>
              </div>
            </div>

            {/* Popular Flowers for Building */}
            <div className="space-y-4">
              <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
                Popular Choices
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {flowers.slice(0, 6).map((flower) => (
                  <div
                    key={flower.id}
                    className="bg-white rounded-2xl shadow-sm overflow-hidden border border-[#E8E3DB]/50"
                  >
                    <img
                      src={flower.image}
                      alt={flower.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-3">
                      <p className="text-sm mb-1" style={{ color: 'var(--charcoal)' }}>{flower.name}</p>
                      <p className="text-xs text-[#B8BCB0] mb-2">₹{flower.price}</p>
                      <Button
                        size="sm"
                        className="w-full h-[40px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium"
                        style={{ border: 'none' }}
                        onClick={() => navigate('/bouquet-builder')}
                      >
                        Select
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Sale Tab Content */}
        {activeTab === 'sale' && (
          <div className="space-y-4">
            <div 
              className="bg-gradient-to-br from-[#C9A69A] to-[#D4A59A] rounded-3xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90 mb-1">Limited Time Offer</p>
                  <h3 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-cormorant)' }}>
                    Spring Sale
                  </h3>
                  <p className="text-sm opacity-90">Up to 30% off selected bouquets</p>
                </div>
                <div className="text-right">
                  <div className="bg-white text-[#C9A69A] px-4 py-2 rounded-full">
                    <span className="text-xl" style={{ fontFamily: 'var(--font-cormorant)' }}>30%</span>
                  </div>
                </div>
              </div>
            </div>

            <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
              On Sale Now
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {saleItems.map((bouquet) => (
                <div
                  key={bouquet.id}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden border border-[#E8E3DB]/50 relative"
                >
                  <div className="absolute top-2 right-2 bg-[#C9A69A] text-white px-3 py-1 rounded-full text-xs z-10">
                    Sale
                  </div>
                  <img
                    src={bouquet.image}
                    alt={bouquet.name}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-3">
                    <p className="text-sm mb-1" style={{ color: 'var(--charcoal)' }}>{bouquet.name}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <p className="text-sm line-through text-[#B8BCB0]">₹{bouquet.price}</p>
                      <p className="text-sm" style={{ color: 'var(--accent-rose)' }}>
                        ₹{Math.round(bouquet.price * 0.7)}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
                      style={{ border: 'none' }}
                      onClick={() => navigate(`/product/${bouquet.id}`)}
                    >
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gifts & Hampers Tab Content */}
        {activeTab === 'gifts' && (
          <div className="space-y-4">
            <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
              Special Gift Sets
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {giftItems.map((gift) => (
                <div
                  key={gift.id}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden border border-[#E8E3DB]/50 cursor-pointer"
                  onClick={() => navigate(`/product/${gift.id}`)}
                >
                  <img
                    src={gift.image}
                    alt={gift.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-3">
                    <p className="text-sm mb-1" style={{ color: 'var(--charcoal)' }}>{gift.name}</p>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-3 h-3 fill-[#C9A69A] text-[#C9A69A]" />
                      <span className="text-xs text-[#B8BCB0]">{gift.rating}</span>
                    </div>
                    <p className="text-sm mb-2" style={{ color: 'var(--accent-rose)' }}>₹{gift.price}</p>
                    <Button
                      size="sm"
                      className="w-full h-[40px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium"
                      style={{ border: 'none' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart({
                          id: `gift-${gift.id}-${Date.now()}`,
                          type: 'bouquet',
                          flower: {
                            id: gift.id,
                            name: gift.name,
                            price: gift.price,
                            image: gift.image,
                            category: 'gift',
                            description: gift.description,
                            rating: gift.rating,
                          },
                          quantity: 1,
                          price: gift.price,
                        });
                        navigate('/cart');
                      }}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Hampers Section */}
            <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)', marginTop: '1.5rem' }}>
              Hampers & More
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {hampers.map((hamper) => (
                <div
                  key={hamper.id}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden border border-[#E8E3DB]/50 cursor-pointer"
                  onClick={() => navigate(`/product/${hamper.id}`)}
                >
                  <img
                    src={hamper.image}
                    alt={hamper.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-3">
                    <p className="text-sm mb-1" style={{ color: 'var(--charcoal)' }}>{hamper.name}</p>
                    <p className="text-sm mb-2" style={{ color: 'var(--accent-rose)' }}>₹{hamper.price}</p>
                    <Button
                      size="sm"
                      className="w-full h-[40px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium"
                      style={{ border: 'none' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart({
                          id: `hamper-${hamper.id}-${Date.now()}`,
                          type: 'bouquet',
                          flower: {
                            id: String(hamper.id),
                            name: hamper.name,
                            price: hamper.price,
                            image: hamper.image,
                            category: 'hamper',
                            description: hamper.description,
                            rating: hamper.rating,
                          },
                          quantity: 1,
                          price: hamper.price,
                        });
                        navigate('/cart');
                      }}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}