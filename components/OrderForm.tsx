
import React, { useState } from 'react';
import { OrderStatus, Order } from '../types';

interface OrderFormProps {
  onSave: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => void;
  onCancel: () => void;
}

export const OrderForm: React.FC<OrderFormProps> = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    vehicleNumber: '',
    vehicleModel: '',
    issue: '',
    photoUrl: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">નવો ઓર્ડર ફોર્મ</h2>
        <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">ગ્રાહકનું નામ</label>
          <input
            required
            type="text"
            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={formData.customerName}
            onChange={e => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
            placeholder="દા.ત. રાજેશભાઈ"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ફોન નંબર</label>
            <input
              required
              type="tel"
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={formData.phoneNumber}
              onChange={e => setFormData(prev => ({ ...prev, phoneNumber: e.target.value }))}
              placeholder="98XXXXXX"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ગાડી નંબર</label>
            <input
              required
              type="text"
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={formData.vehicleNumber}
              onChange={e => setFormData(prev => ({ ...prev, vehicleNumber: e.target.value }))}
              placeholder="GJ XX XX XXXX"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">વાહન મોડેલ</label>
          <input
            required
            type="text"
            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={formData.vehicleModel}
            onChange={e => setFormData(prev => ({ ...prev, vehicleModel: e.target.value }))}
            placeholder="દા.ત. Suzuki Swift"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">ફરિયાદ / કામ</label>
          <textarea
            required
            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            rows={3}
            value={formData.issue}
            onChange={e => setFormData(prev => ({ ...prev, issue: e.target.value }))}
            placeholder="શું પ્રોબ્લેમ છે?"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">વાહનનો ફોટો (વૈકલ્પિક)</label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-lg">
            {formData.photoUrl ? (
              <div className="relative">
                <img src={formData.photoUrl} alt="Vehicle" className="h-32 w-auto rounded-lg shadow-sm" />
                <button 
                  type="button"
                  onClick={() => setFormData(prev => ({...prev, photoUrl: ''}))}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ) : (
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex text-sm text-slate-600">
                  <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500">
                    <span>ફોટો અપલોડ કરો</span>
                    <input type="file" className="sr-only" accept="image/*" onChange={handlePhotoChange} />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-6 py-3 border border-slate-300 rounded-lg text-slate-700 font-bold hover:bg-slate-50"
          >
            રદ કરો
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 shadow-md"
          >
            ઓર્ડર સેવ કરો
          </button>
        </div>
      </form>
    </div>
  );
};
