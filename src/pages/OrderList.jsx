import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRestaurant } from '../state/RestaurantContext.jsx';

const statuses = ['pending', 'in-progress', 'delivered'];

const statusLabel = (status) => {
  if (status === 'pending') return 'Pending';
  if (status === 'in-progress') return 'In Progress';
  return 'Delivered';
};

export default function OrderList() {
  const navigate = useNavigate();
  const { state, addOrder } = useRestaurant();
  const [form, setForm] = useState({
    customerName: '',
    tableNo: '',
    itemName: '',
    quantity: 1,
    notes: '',
  });
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  const visibleOrders = filter === 'all' ? state.orders : state.orders.filter((o) => o.status === filter);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.customerName.trim() || !form.tableNo.trim() || !form.itemName.trim()) {
      setError('Customer, table, and item are required.');
      return;
    }
    const qtyNum = Number(form.quantity);
    if (Number.isNaN(qtyNum) || qtyNum <= 0) {
      setError('Quantity must be a positive number.');
      return;
    }

    const order = {
      id: `ORD-${Date.now()}`,
      customerName: form.customerName.trim(),
      tableNo: form.tableNo.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      items: [{ name: form.itemName.trim(), qty: qtyNum }],
      notes: form.notes.trim(),
    };

    addOrder(order);
    setForm({ customerName: '', tableNo: '', itemName: '', quantity: 1, notes: '' });
    setFilter('all');
    navigate(`/orders/${order.id}`);
  };

  return (
    <div className="grid two">
      <section className="panel">
        <header className="panelHeader">
          <div>
            <div className="eyebrow">New Order</div>
            <h2>Create order</h2>
          </div>
        </header>
        <form className="form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Customer name</span>
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              placeholder="e.g., Rahul"
            />
          </label>

          <label className="field">
            <span>Table number</span>
            <input name="tableNo" value={form.tableNo} onChange={handleChange} placeholder="5" />
          </label>

          <div className="fieldRow">
            <label className="field">
              <span>Item</span>
              <input
                name="itemName"
                value={form.itemName}
                onChange={handleChange}
                placeholder="Veg Burger"
              />
            </label>
            <label className="field fieldSm">
              <span>Qty</span>
              <input
                name="quantity"
                type="number"
                min={1}
                value={form.quantity}
                onChange={handleChange}
              />
            </label>
          </div>

          <label className="field">
            <span>Notes</span>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Allergic to onions"
              rows={3}
            />
          </label>

          {error ? <div className="formError">{error}</div> : null}

          <button className="btn primary" type="submit">Submit order</button>
        </form>
      </section>

      <section className="panel">
        <header className="panelHeader">
          <div>
            <div className="eyebrow">Orders</div>
            <h2>Current orders</h2>
          </div>
          <select
            className="select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {statusLabel(s)}
              </option>
            ))}
          </select>
        </header>

        <div className="list">
          {visibleOrders.length === 0 ? <div className="muted">No orders yet.</div> : null}
          {visibleOrders.map((order) => (
            <article key={order.id} className="cardRow">
              <div>
                <div className="titleRow">
                  <Link className="link" to={`/orders/${order.id}`}>
                    {order.id} · {order.customerName}
                  </Link>
                  <span className={`pill pill-${order.status}`}>{statusLabel(order.status)}</span>
                </div>
                <div className="meta">Table {order.tableNo}</div>
                <div className="meta">Items: {order.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</div>
              </div>
              <div className="meta">{new Date(order.createdAt).toLocaleTimeString()}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
