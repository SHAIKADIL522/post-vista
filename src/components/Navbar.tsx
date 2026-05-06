import React from 'react';
import { Link, useLocation } from 'react-router-dom';
const Navbar: React.FC = () => {
  const location = useLocation();
  return (
    <nav className='navbar'>
      <div className='navbar-inner'>
        <Link to='/' className='navbar-brand'>
          <span>PostVista</span>
        </Link>
        <div className='navbar-links'>
          <Link to='/' className={'nav-link ' + (location.pathname === '/' ? 'active' : '')}>Feed</Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;