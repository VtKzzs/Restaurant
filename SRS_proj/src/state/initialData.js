export const initialData = {
  orders: [
    {
      id: 'ORD-1001',
      customerName: 'Rahul',
      tableNo: '5',
      status: 'pending',
      createdAt: new Date().toISOString(),
      items: [
        { name: 'Veg Burger', qty: 2 },
        { name: 'French Fries', qty: 1 },
      ],
      notes: 'No onions',
    },
    {
      id: 'ORD-1002',
      customerName: 'Ananya',
      tableNo: '2',
      status: 'in-progress',
      createdAt: new Date().toISOString(),
      items: [{ name: 'Paneer Pizza', qty: 1 }],
      notes: '',
    },
  ],
  inventory: [
    { id: 'ING-1', name: 'Tomatoes', stock: 18, lowStockAt: 10, unit: 'pcs' },
    { id: 'ING-2', name: 'Cheese', stock: 3, lowStockAt: 5, unit: 'kg' },
    { id: 'ING-3', name: 'Buns', stock: 22, lowStockAt: 12, unit: 'pcs' },
  ],
  feedback: [
    {
      id: 'FB-1',
      customerName: 'Amit',
      rating: 5,
      message: 'Fast service and tasty food!',
      createdAt: new Date().toISOString(),
    },
  ],
};
