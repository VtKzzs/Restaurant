import { Link } from 'react-router-dom';
import { useRestaurant } from '../state/RestaurantContext.jsx';

const nextStatus = {
  pending: 'in-progress',
  'in-progress': 'delivered',
  delivered: 'delivered',
};

export default function KitchenDashboard() {
  const { state, updateOrderStatus } = useRestaurant();
  const queue = state.orders.filter((o) => o.status !== 'delivered');

  return (
    <div className="panel">
      <header className="panelHeader">
        <div>
          <div className="eyebrow">Kitchen</div>
          <h2>Prep queue</h2>
        </div>
      </header>

      <div className="list">
        {queue.length === 0 ? <div className="muted">No pending items.</div> : null}
        {queue.map((order) => (
          <article key={order.id} className="cardRow">
            <div>
              <div className="titleRow">
                <Link className="link" to={`/orders/${order.id}`}>
                  {order.id} · {order.customerName}
                </Link>
                <span className={`pill pill-${order.status}`}>{order.status}</span>
              </div>
              <div className="meta">Table {order.tableNo}</div>
              <div className="meta">Items: {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</div>
            </div>
            <div className="actions">
              <button
                className="btn primary"
                disabled={order.status === 'delivered'}
                onClick={() => updateOrderStatus({ orderId: order.id, status: nextStatus[order.status] })}
              >
                Mark {nextStatus[order.status]}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
