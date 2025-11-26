import { Route, Routes } from 'react-router-dom';
import Landing from './pages/Landing/landing';
import Login from './pages/Login/login';
import Signup from './pages/Signup/signup';
import Product from './pages/Product/product';
import ProductView from './pages/ProductView/productView';
import AddProduct from './pages/AddProduct/addProduct';
import PrivateRoute from './components/PrivateRoute';
import Cart from './pages/Cart/cart';
import Order from './pages/Order/order';
import Profile from './pages/Profile/profile';
import Reset from './pages/Reset/reset';
import Wishlist from './pages/Wishlist/wishlist';
import ProductCat from './pages/productCat/productcat';
import './App.css';
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<Signup />} />
        <Route path="/reset/:token" element={<Reset />} />
        <Route element={<PrivateRoute />}>
          <Route path="/product" element={<Product />} />
          <Route path="/product/:id" element={<ProductView />} />
          <Route path="/product/:main/:sub" element={<ProductCat />} />
          <Route path="/addproduct" element={<AddProduct />} />
          <Route path="/editproduct/:id" element={<AddProduct />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<Order />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Route>
      </Routes>
    </>
  );
};
export default App;
