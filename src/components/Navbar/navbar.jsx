import { Link, useNavigate } from 'react-router-dom';

import './navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <>
      <nav className="navbar">
        <div className="left-nav">
          <Link to="/">NovaCart</Link>
        </div>
        <div className="right-nav">
          {/* <ul className="nav-links">
            <li>
              <Link to="/login">LOGIN</Link>
            </li>
            <li>
              <Link to="/sign-up">JOIN</Link>
            </li>

            <li>
              <Link
                to="/login"
                onClick={() => {
                  localStorage.removeItem('token');
                  console.log(localStorage);
                }}
              >
                LOGOUT
              </Link>
            </li>
          </ul> */}
        </div>
      </nav>
    </>
  );
};
export default Navbar;
