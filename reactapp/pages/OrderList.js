import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const OrderList = () => {
  const { orders } = useOrder();
  const navigate = useNavigate();

  return (
    <div>
      <h1>Order List</h1>
      <button onClick={() => navigate('/add-order')}>Add Order</button>
      <div>
        {orders.map(order => (
          <div key={order.id} onClick={() => navigate(`/order/${order.id}`)}>
            {order.productName}
          </div>
        ))}
        <div onClick={() => navigate('/order/non-existent')}>Non-existent Order</div>
      </div>
    </div>
  );
};

export default OrderList;