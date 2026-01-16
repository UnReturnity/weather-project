import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Weather from './pages/Weather';
import Reports from './pages/Reports';
import ReportForm from './pages/ReportForm';
import TopUp from './pages/TopUp';
import Upgrade from './pages/Upgrade';
import AdminDashboard from './pages/admin/AdminDashboard';
import DisasterTypeManagement from './pages/admin/DisasterTypeManagement';
import TransactionManagement from './pages/admin/TransactionManagement';

const PrivateRoute = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (user?.role !== 'admin') return <Navigate to="/dashboard" />;
  return children;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="weather" element={<Weather />} />
        <Route path="reports" element={<Reports />} />
        <Route path="reports/new" element={<ReportForm />} />
        <Route path="reports/edit/:id" element={<ReportForm />} />
        <Route path="topup" element={<TopUp />} />
        <Route path="upgrade" element={<Upgrade />} />
        <Route
          path="admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="admin/disaster-types"
          element={
            <AdminRoute>
              <DisasterTypeManagement />
            </AdminRoute>
          }
        />
        <Route
          path="admin/transactions"
          element={
            <AdminRoute>
              <TransactionManagement />
            </AdminRoute>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;

