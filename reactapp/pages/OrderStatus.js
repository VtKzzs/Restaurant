import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const OrderStatus = () => {
  const { id } = useParams();
  const { getOrder, updateOrder } = useOrder();
  const navigate = useNavigate();
  const order = getOrder(id);
  const [currentQuantity, setCurrentQuantity] = useState(order?.quantity || 0);

  const increaseQuantity = () => {
    const newQuantity = currentQuantity + 1;
    setCurrentQuantity(newQuantity);
    updateOrder(id, { quantity: newQuantity });
  };

  const decreaseQuantity = () => {
    const newQuantity = Math.max(0, currentQuantity - 1);
    setCurrentQuantity(newQuantity);
    updateOrder(id, { quantity: newQuantity });
  };

  if (!order) {
    return <div>Order not found!</div>;
  }

  return (
    <div>
      <p>Current Quantity: {currentQuantity}</p>
      <button onClick={increaseQuantity}>+</button>
      <button onClick={decreaseQuantity}>-</button>
      <button onClick={() => navigate(`/order/${id}`)}>
        Back to Order
      </button>
    </div>
  );
};

export default OrderStatus;