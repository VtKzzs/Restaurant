import React, { createContext, useContext, useState } from 'react';

const OrderContext = createContext();

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const addOrder = (order) => {
    const newOrder = {
      id: Date.now().toString(),
      ...order
    };
    setOrders(prev => [...prev, newOrder]);
    return newOrder.id;
  };

  const getOrder = (id) => {
    return orders.find(order => order.id === id);
  };

  const updateOrder = (id, updates) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, ...updates } : order
    ));
  };

  return (
    <OrderContext.Provider value={{
      orders,
      addOrder,
      getOrder,
      updateOrder
    }}>
      {children}
    </OrderContext.Provider>
  );
};