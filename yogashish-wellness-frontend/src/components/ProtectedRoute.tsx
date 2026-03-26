// import { Navigate } from 'react-router-dom';
// import { ReactNode } from 'react';
// import { useAuth } from '../contexts/AuthContext';

// type Role = 'student' | 'pending_instructor' | 'instructor' | 'admin';

// interface ProtectedRouteProps {
//   children: ReactNode;
//   allowedRoles?: Role[];
// }

// const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
//   const { user } = useAuth();

//   if (!user) return <Navigate to="/login" replace />;

//   if (allowedRoles && !allowedRoles.includes(user.role)) {
//     return <Navigate to="/" replace />;
//   }

//   return <>{children}</>;
// };


// export default ProtectedRoute;


import { Navigate } from 'react-router-dom';
import { ReactNode } from 'react';
import { useAuth } from '../contexts/AuthContext';

type Role = 'student' | 'pending_instructor' | 'instructor' | 'admin';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: Role[];
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const { user, loading } = useAuth();

  // ✅ WAIT for auth to load
  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  // ✅ Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ✅ Role check
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;