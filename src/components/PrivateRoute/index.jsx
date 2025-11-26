import { Outlet, Navigate } from 'react-router-dom';
import { CheckToken } from '../../utils';

const PrivateRoute = () => {
  return CheckToken() ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
