import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const OrderDetails = () => {
  const { id } = useParams();
  const { getOrder } = useOrder();
  const navigate = useNavigate();
  const order = getOrder(id);

  if (!order) {
    return <div>Order not found!</div>;
  }

  return (
    <div>
      <h1>{order.productName}</h1>
      <p>Quantity: {order.quantity}</p>
      <button onClick={() => navigate(`/order-status/${id}`)}>
        Update Order Status
      </button>
    </div>
  );
};

export default OrderDetails;