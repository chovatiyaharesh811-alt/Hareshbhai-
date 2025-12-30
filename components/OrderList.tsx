
import React from 'react';
import { Order, OrderStatus } from '../types';

interface OrderListProps {
  orders: Order[];
  onStatusChange: (id: string, newStatus: OrderStatus) => void;
  onDelete: (id: string) => void;
}

export const OrderList: React.FC<OrderListProps> = ({ orders, onStatusChange, onDelete }) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-800">બધા ઓર્ડર્સ ({orders.length})</h2>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-400">
          કોઈ ઓર્ડર મળ્યો નથી.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4">
              {order.photoUrl && (
                <img src={order.photoUrl} alt="Vehicle" className="w-full sm:w-24 h-24 object-cover rounded-lg" />
              )}
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{order.vehicleNumber}</h4>
                    <p className="text-slate-600 font-medium">{order.vehicleModel}</p>
                    <p className="text-sm text-slate-500 mt-1">ગ્રાહક: {order.customerName} ({order.phoneNumber})</p>
                  </div>
                  <button onClick={() => onDelete(order.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
                
                <div className="mt-4 flex flex-wrap gap-2">
                  <select
                    value={order.status}
                    onChange={(e) => onStatusChange(order.id, e.target.value as OrderStatus)}
                    className={`text-xs font-bold px-3 py-1 rounded-full border-none ring-1 appearance-none focus:ring-2 ${
                      order.status === OrderStatus.PENDING ? 'bg-amber-50 text-amber-600 ring-amber-200' :
                      order.status === OrderStatus.IN_PROGRESS ? 'bg-blue-50 text-blue-600 ring-blue-200' :
                      order.status === OrderStatus.COMPLETED ? 'bg-emerald-50 text-emerald-600 ring-emerald-200' :
                      'bg-slate-50 text-slate-600 ring-slate-200'
                    }`}
                  >
                    <option value={OrderStatus.PENDING}>બાકી (Pending)</option>
                    <option value={OrderStatus.IN_PROGRESS}>ચાલુ (In Progress)</option>
                    <option value={OrderStatus.COMPLETED}>પૂર્ણ (Completed)</option>
                    <option value={OrderStatus.DELIVERED}>સોંપેલ (Delivered)</option>
                  </select>
                  <div className="text-xs text-slate-400 mt-1 ml-auto">
                    {new Date(order.createdAt).toLocaleDateString('gu-IN')}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
