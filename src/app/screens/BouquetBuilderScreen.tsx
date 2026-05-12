import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Plus, Minus, X, Heart, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';
import { flowers } from '../data/flowers';
import { useApp } from '../context/AppContext';
import { BackgroundFloralDecoration, FloralDivider } from '../components/decorations/FloralDecorations';

interface SelectedFlower {
  flowerId: string;
  quantity: number;
}

interface WrappingOption {
  id: string;
  name: string;
  image: string;
  price: number;
  description: string;
}

const wrappingOptions: WrappingOption[] = [
  {
    id: 'kraft-paper',
    name: 'Kraft Paper',
    image: 'https://images.unsplash.com/photo-1770022006632-f065c8f02c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrcmFmdCUyMHBhcGVyJTIwd3JhcHBpbmclMjBib3VxdWV0fGVufDF8fHx8MTc3MzczNDAzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 0,
    description: 'Natural & rustic',
  },
  {
    id: 'basket',
    name: 'Basket Arrangement',
    image: 'https://images.unsplash.com/photo-1768903524208-52f036489720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXIlMjBiYXNrZXQlMjBhcnJhbmdlbWVudCUyMHdpY2tlcnxlbnwxfHx8fDE3NzM3MzQwMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 150,
    description: 'Classic & charming',
  },
  {
    id: 'glitter-foil',
    name: 'Glitter Foil',
    image: 'https://images.unsplash.com/photo-1640295308212-c5730d121335?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBib3VxdWV0JTIwd3JhcHBpbmclMjBmb2lsfGVufDF8fHx8MTc3MzczNDAzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 100,
    description: 'Festive & glamorous',
  },
  {
    id: 'premium',
    name: 'Premium Luxury',
    image: 'https://images.unsplash.com/photo-1759563874687-bc882182c3be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwZ2lmdCUyMHdyYXBwaW5nJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzM3MzQwMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 250,
    description: 'Elegant & sophisticated',
  },
];

export function BouquetBuilderScreen() {
  const navigate = useNavigate();
  const { addToCart, setCurrentBouquet } = useApp();
  const [selectedFlowers, setSelectedFlowers] = useState<SelectedFlower[]>([]);
  const [selectedWrapping, setSelectedWrapping] = useState<string>('kraft-paper');
  const [likedFlowers, setLikedFlowers] = useState<Set<string>>(new Set());
  const [step, setStep] = useState<'select' | 'wrap' | 'summary'>('select');

  const handleAddFlower = (flowerId: string) => {
    const existing = selectedFlowers.find(f => f.flowerId === flowerId);
    if (existing) {
      setSelectedFlowers(selectedFlowers.map(f => 
        f.flowerId === flowerId ? { ...f, quantity: f.quantity + 1 } : f
      ));
    } else {
      setSelectedFlowers([...selectedFlowers, { flowerId, quantity: 1 }]);
    }
  };

  const handleRemoveFlower = (flowerId: string) => {
    setSelectedFlowers(selectedFlowers.filter(f => f.flowerId !== flowerId));
  };

  const handleUpdateQuantity = (flowerId: string, delta: number) => {
    setSelectedFlowers(selectedFlowers.map(f => {
      if (f.flowerId === flowerId) {
        const newQuantity = Math.max(1, f.quantity + delta);
        return { ...f, quantity: newQuantity };
      }
      return f;
    }).filter(f => f.quantity > 0));
  };

  const toggleLike = (flowerId: string) => {
    const newLiked = new Set(likedFlowers);
    if (newLiked.has(flowerId)) {
      newLiked.delete(flowerId);
    } else {
      newLiked.add(flowerId);
    }
    setLikedFlowers(newLiked);
  };

  const calculateTotal = () => {
    const flowersTotal = selectedFlowers.reduce((sum, sf) => {
      const flower = flowers.find(f => f.id === sf.flowerId);
      return sum + (flower?.price || 0) * sf.quantity;
    }, 0);
    const wrapping = wrappingOptions.find(w => w.id === selectedWrapping);
    return flowersTotal + (wrapping?.price || 0);
  };

  const handleAddToCart = () => {
    if (selectedFlowers.length === 0) return;

    const bouquetItems = selectedFlowers.map(sf => ({
      flowerId: sf.flowerId,
      color: 'Mixed',
      quantity: sf.quantity,
    }));

    const wrapping = wrappingOptions.find(w => w.id === selectedWrapping);

    addToCart({
      id: `custom-${Date.now()}`,
      type: 'custom',
      customBouquet: {
        id: `bouquet-${Date.now()}`,
        items: bouquetItems,
        wrapping: wrapping ? {
          id: wrapping.id,
          name: wrapping.name,
          price: wrapping.price,
        } : undefined,
        totalPrice: calculateTotal(),
      },
      quantity: 1,
      price: calculateTotal(),
    });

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
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-[#E8E3DB] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => step === 'select' ? navigate('/home') : setStep(step === 'wrap' ? 'select' : 'wrap')}>
              <ArrowLeft className="w-6 h-6" style={{ color: 'var(--charcoal)' }} />
            </button>
            <h2 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
              Build Your Bouquet
            </h2>
          </div>
          <div className="flex items-center gap-1">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-rose)' }} />
          </div>
        </div>
        
        {/* Progress Steps */}
        <div className="flex items-center gap-2 mt-4">
          <div 
            className="flex-1 h-1 rounded-full transition-all"
            style={{ background: step === 'select' || step === 'wrap' || step === 'summary' ? 'var(--accent-rose)' : '#E8E3DB' }}
          />
          <div 
            className="flex-1 h-1 rounded-full transition-all"
            style={{ background: step === 'wrap' || step === 'summary' ? 'var(--accent-rose)' : '#E8E3DB' }}
          />
          <div 
            className="flex-1 h-1 rounded-full transition-all"
            style={{ background: step === 'summary' ? 'var(--accent-rose)' : '#E8E3DB' }}
          />
        </div>
      </div>

      <div className="px-6 py-6 pb-32 relative z-10">
        {/* Step 1: Select Flowers */}
        {step === 'select' && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
                Select Your Flowers
              </h3>
              <p className="text-sm text-[#B8BCB0] mt-1">
                Choose multiple flowers to create your perfect arrangement
              </p>
            </div>

            {/* Selected Flowers Summary */}
            {selectedFlowers.length > 0 && (
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#E8E3DB]/50">
                <div className="flex items-center justify-between mb-4">
                  <h4 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
                    Selected Flowers
                  </h4>
                  <span className="text-sm text-[#B8BCB0]">
                    {selectedFlowers.reduce((sum, f) => sum + f.quantity, 0)} stems
                  </span>
                </div>
                <div className="space-y-3">
                  {selectedFlowers.map(sf => {
                    const flower = flowers.find(f => f.id === sf.flowerId);
                    if (!flower) return null;
                    return (
                      <div key={sf.flowerId} className="flex items-center gap-3">
                        <img 
                          src={flower.image} 
                          alt={flower.name}
                          className="w-12 h-12 object-cover rounded-xl"
                        />
                        <div className="flex-1">
                          <p className="text-sm" style={{ color: 'var(--charcoal)' }}>{flower.name}</p>
                          <p className="text-xs text-[#B8BCB0]">₹{flower.price}/stem</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateQuantity(sf.flowerId, -1)}
                            className="w-7 h-7 rounded-full bg-[#F5F1EB] flex items-center justify-center"
                          >
                            <Minus className="w-3 h-3" style={{ color: 'var(--charcoal)' }} />
                          </button>
                          <span className="w-6 text-center text-sm" style={{ color: 'var(--charcoal)' }}>
                            {sf.quantity}
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(sf.flowerId, 1)}
                            className="w-7 h-7 rounded-full bg-[#F5F1EB] flex items-center justify-center"
                          >
                            <Plus className="w-3 h-3" style={{ color: 'var(--charcoal)' }} />
                          </button>
                        </div>
                        <button
                          onClick={() => handleRemoveFlower(sf.flowerId)}
                          className="text-red-400 hover:text-red-500"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <FloralDivider />

            {/* Available Flowers */}
            <div className="space-y-4">
              <h4 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
                Available Flowers
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {flowers.map((flower) => {
                  const isSelected = selectedFlowers.some(f => f.flowerId === flower.id);
                  const isLiked = likedFlowers.has(flower.id);
                  
                  return (
                    <div
                      key={flower.id}
                      className={`bg-white rounded-3xl p-4 shadow-sm border transition-all ${
                        isSelected 
                          ? 'border-[#C9A69A] ring-2 ring-[#C9A69A]/20' 
                          : 'border-[#E8E3DB]/50 hover:border-[#C9A69A]/50'
                      }`}
                    >
                      <div className="relative mb-3">
                        <img
                          src={flower.image}
                          alt={flower.name}
                          className="w-full h-32 object-cover rounded-2xl"
                        />
                        <button
                          onClick={() => toggleLike(flower.id)}
                          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm"
                        >
                          <Heart 
                            className={`w-4 h-4 ${isLiked ? 'fill-red-400 text-red-400' : 'text-[#B8BCB0]'}`}
                          />
                        </button>
                      </div>
                      <p 
                        className="text-center mb-1 text-sm"
                        style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
                      >
                        {flower.name}
                      </p>
                      <p className="text-xs text-[#B8BCB0] text-center mb-3">
                        ₹{flower.price}/stem
                      </p>
                      <Button
                        onClick={() => handleAddFlower(flower.id)}
                        className={`w-full rounded-full text-sm h-9 ${
                          isSelected 
                            ? 'bg-[#C9A69A] text-white' 
                            : 'bg-[#F5F1EB] hover:bg-[#E8E3DB]'
                        }`}
                        style={!isSelected ? { color: 'var(--charcoal)' } : {}}
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        {isSelected ? 'Add More' : 'Add'}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Select Wrapping */}
        {step === 'wrap' && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
                Choose Your Wrapping
              </h3>
              <p className="text-sm text-[#B8BCB0] mt-1">
                Select the perfect presentation for your bouquet
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {wrappingOptions.map((wrap) => {
                const isSelected = selectedWrapping === wrap.id;
                
                return (
                  <button
                    key={wrap.id}
                    onClick={() => setSelectedWrapping(wrap.id)}
                    className={`bg-white rounded-3xl p-4 shadow-sm border transition-all text-left ${
                      isSelected 
                        ? 'border-[#C9A69A] ring-2 ring-[#C9A69A]/20' 
                        : 'border-[#E8E3DB]/50 hover:border-[#C9A69A]/50'
                    }`}
                  >
                    <div className="relative mb-3">
                      <img
                        src={wrap.image}
                        alt={wrap.name}
                        className="w-full h-32 object-cover rounded-2xl"
                      />
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#C9A69A] flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                    <p 
                      className="mb-1 text-sm"
                      style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
                    >
                      {wrap.name}
                    </p>
                    <p className="text-xs text-[#B8BCB0] mb-2">{wrap.description}</p>
                    <p className="text-xs" style={{ color: 'var(--accent-rose)' }}>
                      {wrap.price === 0 ? 'Free' : `+₹${wrap.price}`}
                    </p>
                  </button>
                );
              })}
            </div>

            <FloralDivider />

            {/* Preview */}
            <div className="bg-gradient-to-br from-white to-[#F5F1EB] rounded-3xl p-6 border border-[#E8E3DB]/50">
              <h4 
                className="mb-4"
                style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
              >
                Your Selection
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#B8BCB0]">Flowers:</span>
                  <span style={{ color: 'var(--charcoal)' }}>
                    {selectedFlowers.length} types
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#B8BCB0]">Total stems:</span>
                  <span style={{ color: 'var(--charcoal)' }}>
                    {selectedFlowers.reduce((sum, f) => sum + f.quantity, 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#B8BCB0]">Wrapping:</span>
                  <span style={{ color: 'var(--charcoal)' }}>
                    {wrappingOptions.find(w => w.id === selectedWrapping)?.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Summary */}
        {step === 'summary' && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
                Order Summary
              </h3>
              <p className="text-sm text-[#B8BCB0] mt-1">
                Review your custom bouquet
              </p>
            </div>

            {/* Bouquet Summary */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E8E3DB]/50 space-y-4">
              <h4 style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}>
                Flowers
              </h4>
              {selectedFlowers.map(sf => {
                const flower = flowers.find(f => f.id === sf.flowerId);
                if (!flower) return null;
                return (
                  <div key={sf.flowerId} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img 
                        src={flower.image} 
                        alt={flower.name}
                        className="w-12 h-12 object-cover rounded-xl"
                      />
                      <div>
                        <p className="text-sm" style={{ color: 'var(--charcoal)' }}>{flower.name}</p>
                        <p className="text-xs text-[#B8BCB0]">{sf.quantity} stems × ₹{flower.price}</p>
                      </div>
                    </div>
                    <p className="text-sm" style={{ color: 'var(--accent-rose)' }}>
                      ₹{flower.price * sf.quantity}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Wrapping */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E8E3DB]/50">
              <h4 
                className="mb-3"
                style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--charcoal)' }}
              >
                Wrapping
              </h4>
              <div className="flex items-center justify-between">
                <span className="text-sm" style={{ color: 'var(--charcoal)' }}>
                  {wrappingOptions.find(w => w.id === selectedWrapping)?.name}
                </span>
                <span className="text-sm" style={{ color: 'var(--accent-rose)' }}>
                  {wrappingOptions.find(w => w.id === selectedWrapping)?.price === 0 
                    ? 'Free' 
                    : `₹${wrappingOptions.find(w => w.id === selectedWrapping)?.price}`}
                </span>
              </div>
            </div>

            {/* Total */}
            <div className="bg-gradient-to-br from-[#C9A69A]/10 to-[#D4A59A]/10 rounded-3xl p-6 border border-[#C9A69A]/20">
              <div className="flex items-center justify-between">
                <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.25rem', color: 'var(--charcoal)' }}>
                  Total
                </span>
                <span style={{ fontFamily: 'var(--font-cormorant)', fontSize: '2rem', color: 'var(--accent-rose)' }}>
                  ₹{calculateTotal()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-[#E8E3DB] px-6 py-6 z-10">
        {step === 'select' && selectedFlowers.length > 0 && (
          <Button
            onClick={() => setStep('wrap')}
            className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
            style={{ border: 'none' }}
          >
            Continue to Wrapping
          </Button>
        )}
        {step === 'wrap' && (
          <Button
              onClick={() => setStep('summary')}
              className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
              style={{ border: 'none' }}
            >
              Review Bouquet
            </Button>
        )}
        {step === 'summary' && (
          <Button
            onClick={handleAddToCart}
            className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
            style={{ border: 'none' }}
          >
            <Check className="w-5 h-5 mr-2" />
            Add to Cart • ₹{calculateTotal()}
          </Button>
        )}
      </div>
    </div>
  );
}