
import React from 'react';
import { Order, OrderStatus } from '../types';

interface DashboardProps {
  orders: Order[];
  onCreateNew: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ orders, onCreateNew }) => {
  const stats = {
    pending: orders.filter(o => o.status === OrderStatus.PENDING).length,
    active: orders.filter(o => o.status === OrderStatus.IN_PROGRESS).length,
    completed: orders.filter(o => o.status === OrderStatus.COMPLETED).length,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm font-medium">બાકી કામ</p>
          <h3 className="text-2xl font-bold text-amber-600">{stats.pending}</h3>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm font-medium">ચાલુ કામ</p>
          <h3 className="text-2xl font-bold text-blue-600">{stats.active}</h3>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm font-medium">પૂર્ણ થયેલ</p>
          <h3 className="text-2xl font-bold text-emerald-600">{stats.completed}</h3>
        </div>
      </div>

      <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center mb-4 shadow-lg">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-indigo-900 mb-2">નવો ઓર્ડર લો</h2>
        <p className="text-indigo-700 mb-6">નવા વાહનની વિગતો દાખલ કરો અને કામ શરૂ કરો.</p>
        <button
          onClick={onCreateNew}
          className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-transform active:scale-95 shadow-md w-full sm:w-auto"
        >
          નવો ઓર્ડર ઉમેરો
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800">તાજેતરના ઓર્ડર્સ</h3>
        <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
          {orders.length === 0 ? (
            <div className="p-8 text-center text-slate-400">હજુ સુધી કોઈ ઓર્ડર નથી.</div>
          ) : (
            orders.slice(0, 5).map(order => (
              <div key={order.id} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                <div>
                  <h4 className="font-bold text-slate-900">{order.vehicleNumber}</h4>
                  <p className="text-sm text-slate-500">{order.customerName} - {order.vehicleModel}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  order.status === OrderStatus.PENDING ? 'bg-amber-100 text-amber-700' :
                  order.status === OrderStatus.IN_PROGRESS ? 'bg-blue-100 text-blue-700' :
                  'bg-emerald-100 text-emerald-700'
                }`}>
                  {order.status === OrderStatus.PENDING ? 'બાકી' : order.status === OrderStatus.IN_PROGRESS ? 'ચાલુ' : 'પૂર્ણ'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
