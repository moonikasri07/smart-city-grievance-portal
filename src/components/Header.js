import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const e = React.createElement;

function Header({ role, onLogout }) {
  const navigate = useNavigate();

  const navItems = [
    e(
      NavLink,
      {
        to: '/',
        end: true,
        className: ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link'),
        key: 'home',
      },
      'Home'
    ),
    e(
      NavLink,
      {
        to: '/login',
        className: ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link'),
        key: 'login',
      },
      'Login'
    ),
    e(
      NavLink,
      {
        to: '/register',
        className: ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link'),
        key: 'register',
      },
      'Register'
    ),
    e(
      NavLink,
      {
        to: '/complaint',
        className: ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link'),
        key: 'complaint',
      },
      'Complaint'
    ),
    e(
      NavLink,
      {
        to: '/track',
        className: ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link'),
        key: 'track',
      },
      'Track'
    ),
  ];

  if (role === 'admin') {
    navItems.push(
      e(
        NavLink,
        {
          to: '/admin',
          className: ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link'),
          key: 'admin',
        },
        'Admin Dashboard'
      )
    );
  }

  if (role) {
    navItems.push(
      e(
        'button',
        {
          type: 'button',
          className: 'secondary-btn',
          onClick: () => {
            if (onLogout) onLogout();
            navigate('/login');
          },
          key: 'logout',
        },
        'Logout'
      )
    );
  }

  return e(
    'header',
    { className: 'header' },
    e(
      'div',
      { className: 'header-brand' },
      e('h2', null, 'Smart City Portal'),
      e('p', { className: 'header-tagline' }, 'Grievance system navigation')
    ),
    e('nav', { className: 'nav-links' }, navItems)
  );
}

export default Header;
