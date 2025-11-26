import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/navbar';
import axios from 'axios';
import './login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prevData => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://localhost:8000/users/log-in',
        formData
      );

      localStorage.setItem('token', res.data.token);

      navigate('/product');
    } catch (err) {
      console.error(err);
      alert('Invalid credentials');
    }
  };

  const onForget = async () => {
    try {
      const res = await axios.post(
        'http://localhost:8000/users/forget',
        formData
      );
      setMessage('email has been sent');
    } catch (err) {
      console.error(err);
      alert('Invalid credentials');
    }
  };

  return (
    <div className="login-container">
      <Navbar />
      <form onSubmit={handleSubmit}>
        <h1 className="form-title">WELCOME BACK</h1>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button className="login-btn" type="submit">
          LOG IN
        </button>
        <p onClick={onForget}>forget password?</p>

        <div className="or-divider">
          <span className="line"></span>
          <span className="or-text">OR</span>
          <span className="line"></span>
        </div>

        <div className="or-sign">
          <p> New to the Place?</p>
          <p onClick={() => navigate('/sign-up')} className="or-btn">
            sign-up
          </p>
        </div>

        
      </form>
    </div>
  );
};

export default Login;
