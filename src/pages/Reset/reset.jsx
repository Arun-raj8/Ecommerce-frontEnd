import axios from 'axios';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './reset.css';

const Reset = () => {
  const [body, setBody] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const navigate = useNavigate();
  const { token } = useParams();

  const onReset = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/users/reset', {
        ...body,
        token,
      });
      navigate('/login');
    } catch (e) {
      alert('Something went wrong!');
      console.error(e.message);
    }
  };

  const handleChange = e => {
    setBody({ ...body, [e.target.name]: e.target.value });
  };

  return (
    <div className="reset-container">
      <h1 className='reset-title'>NovaCart</h1>
      <div className="reset-card">
        <h2>Reset Password</h2>
        <form onSubmit={onReset}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={body.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="New password"
            value={body.password}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm password"
            value={body.confirmPassword}
            onChange={handleChange}
            required
          />
          <button type="submit">Reset Password</button>
        </form>
      </div>
    </div>
  );
};

export default Reset;
