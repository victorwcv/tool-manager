import { Navigate, Outlet } from "react-router";

type PrivateRouteProps = {
  isAuthenticated?: boolean; 
};

export const PrivateRoute: React.FC<PrivateRouteProps> = ({ isAuthenticated = false }) => {
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};