import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useApp } from '../context/AppContext';

export function AddressScreen() {
  const navigate = useNavigate();
  const { setAddress } = useApp();
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    addressLine: '',
    city: '',
    state: '',
    pincode: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAddress(formData);
    navigate('/payment');
  };

  return (
    <div className="min-h-screen bg-[#FFF6F0]" style={{ fontFamily: 'var(--font-poppins)' }}>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white shadow-sm px-6 py-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/order-summary')}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2>Delivery Address</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4 pb-32">
        <p className="text-gray-600 mb-6">Please enter your delivery details</p>

        {/* Full Name */}
        <div className="space-y-2">
          <label className="text-sm text-gray-700">Full Name</label>
          <Input
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="h-12 rounded-2xl bg-white border-gray-200"
            required
          />
        </div>

        {/* Phone Number */}
        <div className="space-y-2">
          <label className="text-sm text-gray-700">Phone Number</label>
          <Input
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            className="h-12 rounded-2xl bg-white border-gray-200"
            required
          />
        </div>

        {/* Address Line */}
        <div className="space-y-2">
          <label className="text-sm text-gray-700">Address Line</label>
          <Input
            name="addressLine"
            value={formData.addressLine}
            onChange={handleChange}
            placeholder="House no., Building name, Street"
            className="h-12 rounded-2xl bg-white border-gray-200"
            required
          />
        </div>

        {/* City */}
        <div className="space-y-2">
          <label className="text-sm text-gray-700">City</label>
          <Input
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter city"
            className="h-12 rounded-2xl bg-white border-gray-200"
            required
          />
        </div>

        {/* State and Pincode */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm text-gray-700">State</label>
            <Input
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="State"
              className="h-12 rounded-2xl bg-white border-gray-200"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-700">Pincode</label>
            <Input
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              placeholder="Pincode"
              className="h-12 rounded-2xl bg-white border-gray-200"
              required
            />
          </div>
        </div>

        {/* Saved Addresses (Optional) */}
        <div className="pt-4">
          <h4 className="mb-3">Saved Addresses</h4>
          <div className="bg-white rounded-2xl p-4 border-2 border-dashed border-gray-200 text-center text-gray-400">
            <p className="text-sm">No saved addresses</p>
          </div>
        </div>
      </form>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t px-6 py-6">
        <Button
          onClick={handleSubmit}
          className="w-full h-[60px] rounded-2xl bg-[#C9A69A] text-white shadow-lg font-medium text-lg"
          style={{ border: 'none' }}
        >
          Continue to Payment
        </Button>
      </div>
    </div>
  );
}
