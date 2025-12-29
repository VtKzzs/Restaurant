import React, { useState } from 'react';

const OrderContext = React.createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const addOrder = (order) => {
    const newOrder = { id: Date.now().toString(), ...order };
    setOrders(prev => [...prev, newOrder]);
    return newOrder.id;
  };

  const getOrder = (id) => orders.find(order => order.id === id);

  const updateOrder = (id, updates) => {
    setOrders(prev => prev.map(order => 
      order.id === id ? { ...order, ...updates } : order
    ));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, getOrder, updateOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

const useOrder = () => React.useContext(OrderContext);

function AppContent() {
  const [currentPage, setCurrentPage] = useState('list');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [formData, setFormData] = useState({ productName: '', quantity: '' });
  const { orders, addOrder, getOrder, updateOrder } = useOrder();

  const handleAddOrder = () => setCurrentPage('add');
  const handleSubmit = () => {
    if (formData.productName && formData.quantity) {
      addOrder({ productName: formData.productName, quantity: parseInt(formData.quantity) });
      setFormData({ productName: '', quantity: '' });
      setCurrentPage('list');
    }
  };

  const handleOrderClick = (id) => {
    setSelectedOrderId(id);
    setCurrentPage('details');
  };

  const handleUpdateStatus = () => setCurrentPage('status');
  const handleBackToOrder = () => setCurrentPage('details');

  const increaseQuantity = () => {
    const order = getOrder(selectedOrderId);
    if (order) updateOrder(selectedOrderId, { quantity: order.quantity + 1 });
  };

  const decreaseQuantity = () => {
    const order = getOrder(selectedOrderId);
    if (order) updateOrder(selectedOrderId, { quantity: Math.max(0, order.quantity - 1) });
  };

  if (currentPage === 'add') {
    return (
      <div>
        <input
          placeholder="Product Name"
          value={formData.productName}
          onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
        />
        <input
          placeholder="Quantity"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
        />
        <button onClick={handleSubmit}>Submit</button>
      </div>
    );
  }

  if (currentPage === 'details') {
    const order = getOrder(selectedOrderId);
    if (!order) return <div>Order not found!</div>;
    return (
      <div>
        <h1>{order.productName}</h1>
        <p>Quantity: {order.quantity}</p>
        <button onClick={handleUpdateStatus}>Update Order Status</button>
      </div>
    );
  }

  if (currentPage === 'status') {
    const order = getOrder(selectedOrderId);
    return (
      <div>
        <p>Current Quantity: {order?.quantity}</p>
        <button onClick={increaseQuantity}>+</button>
        <button onClick={decreaseQuantity}>-</button>
        <button onClick={handleBackToOrder}>Back to Order</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Order List</h1>
      <button onClick={handleAddOrder}>Add Order</button>
      <div>
        {orders.map(order => (
          <div key={order.id} onClick={() => handleOrderClick(order.id)}>
            {order.productName}
          </div>
        ))}
        <div onClick={() => handleOrderClick('non-existent')}>Non-existent Order</div>
      </div>
    </div>
  );
}

function App() {
  return (
    <OrderProvider>
      <AppContent />
    </OrderProvider>
  );
}

export default App;