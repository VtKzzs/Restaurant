const normalizeStatus = (status) => {
  if (status === 'pending' || status === 'in-progress' || status === 'delivered') return status;
  return 'pending';
};

export const restaurantReducer = (state, action) => {
  switch (action.type) {
    case 'order/add': {
      const order = action.payload;
      return {
        ...state,
        orders: [order, ...state.orders],
      };
    }

    case 'order/updateStatus': {
      const { orderId, status } = action.payload;
      const nextStatus = normalizeStatus(status);
      return {
        ...state,
        orders: state.orders.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)),
      };
    }

    case 'inventory/setStock': {
      const { ingredientId, stock } = action.payload;
      return {
        ...state,
        inventory: state.inventory.map((i) =>
          i.id === ingredientId ? { ...i, stock: Number(stock) } : i,
        ),
      };
    }

    case 'feedback/add': {
      const fb = action.payload;
      return {
        ...state,
        feedback: [fb, ...state.feedback],
      };
    }

    default:
      return state;
  }
};
