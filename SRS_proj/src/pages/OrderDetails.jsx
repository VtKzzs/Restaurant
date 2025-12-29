import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useRestaurant } from '../state/RestaurantContext.jsx';

const statuses = ['pending', 'in-progress', 'delivered'];

export default function OrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { state, updateOrderStatus } = useRestaurant();
  const order = state.orders.find((o) => o.id === orderId);
  const [status, setStatus] = useState(order?.status ?? 'pending');

  if (!order) {
    return (
      <div className="panel">
        <h2>Order not found</h2>
        <button className="btn" onClick={() => navigate('/')}>Back to orders</button>
      </div>
    );
  }

  const handleStatus = (e) => {
    e.preventDefault();
    updateOrderStatus({ orderId: order.id, status });
  };

  return (
    <div className="panel">
      <header className="panelHeader">
        <div>
          <div className="eyebrow">Order Details</div>
          <h2>{order.id}</h2>
        </div>
        <span className={`pill pill-${order.status}`}>{order.status}</span>
      </header>

      <div className="grid two">
        <div>
          <div className="label">Customer</div>
          <div className="h4">{order.customerName}</div>
          <div className="meta">Table {order.tableNo}</div>
          <div className="meta">Placed {new Date(order.createdAt).toLocaleString()}</div>
        </div>
        <div>
          <form className="form" onSubmit={handleStatus}>
            <label className="field">
              <span>Status</span>
              <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <button className="btn primary" type="submit">Update status</button>
          </form>
        </div>
      </div>

      <div className="section">
        <div className="label">Items</div>
        <ul className="bullets">
          {order.items.map((item, idx) => (
            <li key={`${item.name}-${idx}`}>
              {item.qty}× {item.name}
            </li>
          ))}
        </ul>
      </div>

      {order.notes ? (
        <div className="section">
          <div className="label">Notes</div>
          <div className="callout">{order.notes}</div>
        </div>
      ) : null}

      <button className="btn" onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}
