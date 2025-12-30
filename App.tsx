
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { OrderForm } from './components/OrderForm';
import { OrderList } from './components/OrderList';
import { ImageEditor } from './components/ImageEditor';
import { Order, OrderStatus } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'ai-edit'>('dashboard');
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('garage_orders');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    localStorage.setItem('garage_orders', JSON.stringify(orders));
  }, [orders]);

  const handleAddOrder = (newOrderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => {
    const newOrder: Order = {
      ...newOrderData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
      status: OrderStatus.PENDING,
    };
    setOrders(prev => [newOrder, ...prev]);
    setIsCreating(false);
    setActiveTab('orders');
  };

  const handleStatusChange = (id: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, status: newStatus } : order
    ));
  };

  const handleDeleteOrder = (id: string) => {
    if (window.confirm('શું તમે આ ઓર્ડર કાઢી નાખવા માંગો છો?')) {
      setOrders(prev => prev.filter(order => order.id !== id));
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {isCreating ? (
        <OrderForm 
          onSave={handleAddOrder} 
          onCancel={() => setIsCreating(false)} 
        />
      ) : (
        <>
          {activeTab === 'dashboard' && (
            <Dashboard orders={orders} onCreateNew={() => setIsCreating(true)} />
          )}
          
          {activeTab === 'orders' && (
            <OrderList 
              orders={orders} 
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteOrder}
            />
          )}

          {activeTab === 'ai-edit' && (
            <ImageEditor />
          )}
        </>
      )}

      {/* Persistent Floating Action Button for mobile */}
      {!isCreating && activeTab !== 'ai-edit' && (
        <button
          onClick={() => setIsCreating(true)}
          className="fixed bottom-24 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-indigo-700 active:scale-90 transition-all z-40 sm:hidden"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      )}
    </Layout>
  );
};

export default App;
