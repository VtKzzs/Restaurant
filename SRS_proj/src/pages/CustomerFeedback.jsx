import { useState } from 'react';
import { useRestaurant } from '../state/RestaurantContext.jsx';

export default function CustomerFeedback() {
  const { state, addFeedback } = useRestaurant();
  const [form, setForm] = useState({ name: '', rating: 5, message: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim()) {
      setError('Name is required.');
      return;
    }
    const ratingNum = Number(form.rating);
    if (Number.isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      setError('Rating must be between 1 and 5.');
      return;
    }
    if (form.message.trim().length < 5) {
      setError('Feedback should be at least 5 characters.');
      return;
    }

    addFeedback({
      id: `FB-${Date.now()}`,
      customerName: form.name.trim(),
      rating: ratingNum,
      message: form.message.trim(),
      createdAt: new Date().toISOString(),
    });
    setForm({ name: '', rating: 5, message: '' });
  };

  return (
    <div className="grid two">
      <section className="panel">
        <header className="panelHeader">
          <div>
            <div className="eyebrow">Customer Feedback</div>
            <h2>Submit feedback</h2>
          </div>
        </header>
        <form className="form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Name</span>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Customer name" />
          </label>
          <label className="field">
            <span>Rating (1-5)</span>
            <input
              name="rating"
              type="number"
              min={1}
              max={5}
              value={form.rating}
              onChange={handleChange}
            />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Share your experience"
            />
          </label>
          {error ? <div className="formError">{error}</div> : null}
          <button className="btn primary" type="submit">Submit</button>
        </form>
      </section>

      <section className="panel">
        <header className="panelHeader">
          <div>
            <div className="eyebrow">Recent Feedback</div>
            <h2>What guests say</h2>
          </div>
        </header>
        <div className="list">
          {state.feedback.length === 0 ? <div className="muted">No feedback yet.</div> : null}
          {state.feedback.map((fb) => (
            <article key={fb.id} className="card">
              <div className="titleRow">
                <div className="title">{fb.customerName}</div>
                <span className="pill">{fb.rating}★</span>
              </div>
              <div className="meta">{new Date(fb.createdAt).toLocaleString()}</div>
              <p>{fb.message}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
