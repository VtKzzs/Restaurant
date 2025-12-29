import { useState } from 'react';
import { useRestaurant } from '../state/RestaurantContext.jsx';

export default function InventoryDashboard() {
  const { state, setIngredientStock } = useRestaurant();
  const [editing, setEditing] = useState({ id: '', stock: '' });
  const [error, setError] = useState('');

  const beginEdit = (id, stock) => {
    setEditing({ id, stock: String(stock) });
    setError('');
  };

  const submit = (e) => {
    e.preventDefault();
    if (!editing.id) return;
    const value = Number(editing.stock);
    if (Number.isNaN(value) || value < 0) {
      setError('Stock must be a non-negative number.');
      return;
    }
    setIngredientStock({ ingredientId: editing.id, stock: value });
    setEditing({ id: '', stock: '' });
  };

  return (
    <div className="panel">
      <header className="panelHeader">
        <div>
          <div className="eyebrow">Inventory</div>
          <h2>Ingredient stock</h2>
        </div>
      </header>

      <div className="list">
        {state.inventory.map((ing) => {
          const low = ing.stock <= ing.lowStockAt;
          const isEditing = editing.id === ing.id;
          return (
            <article key={ing.id} className="cardRow">
              <div>
                <div className="titleRow">
                  <div className="title">{ing.name}</div>
                  {low ? <span className="pill pill-warn">Low</span> : null}
                </div>
                <div className="meta">
                  Stock: {ing.stock} {ing.unit} · Low at {ing.lowStockAt} {ing.unit}
                </div>
              </div>
              <div className="meta">
                <button className="btn" onClick={() => beginEdit(ing.id, ing.stock)}>
                  Update
                </button>
              </div>
              {isEditing ? (
                <form className="inlineForm" onSubmit={submit}>
                  <input
                    className="inputSm"
                    type="number"
                    value={editing.stock}
                    onChange={(e) => setEditing((x) => ({ ...x, stock: e.target.value }))}
                    min={0}
                  />
                  <button className="btn primary" type="submit">Save</button>
                  <button className="btn ghost" type="button" onClick={() => setEditing({ id: '', stock: '' })}>
                    Cancel
                  </button>
                </form>
              ) : null}
            </article>
          );
        })}
      </div>

      {error ? <div className="formError">{error}</div> : null}
    </div>
  );
}
