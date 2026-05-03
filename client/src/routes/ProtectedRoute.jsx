import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children, requiredRole = 'user' }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="flex justify-center mt-20"><div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div></div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole === 'admin' && user.role !== 'admin') {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};
