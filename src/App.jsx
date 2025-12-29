import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import CustomerFeedback from './pages/CustomerFeedback.jsx';
import InventoryDashboard from './pages/InventoryDashboard.jsx';
import KitchenDashboard from './pages/KitchenDashboard.jsx';
import OrderDetails from './pages/OrderDetails.jsx';
import OrderList from './pages/OrderList.jsx';
import './App.css';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<OrderList />} />
        <Route path="/orders/:orderId" element={<OrderDetails />} />
        <Route path="/inventory" element={<InventoryDashboard />} />
        <Route path="/kitchen" element={<KitchenDashboard />} />
        <Route path="/feedback" element={<CustomerFeedback />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
