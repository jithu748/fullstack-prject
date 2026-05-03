import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import { ProtectedRoute } from './routes/ProtectedRoute';
import SidebarLayout from './components/SidebarLayout';
import PublicLayout from './components/PublicLayout';

function App() {
  return (
    <Routes>
      {/* Public Pages Wrapper */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Protected Dashboard Wrap */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <SidebarLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
      </Route>

      {/* Protected Admin Wrap */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <SidebarLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Admin />} />
      </Route>
    </Routes>
  );
}

export default App;
