import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Boxes,
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  Truck,
  BarChart3,
  Users,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

export const Navbar = () => {
  const { user, role, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/products', label: 'Catalog', icon: Package },
    { to: '/inventory', label: 'Inventory', icon: Warehouse },
    { to: '/orders', label: 'Orders', icon: ShoppingCart },
    { to: '/suppliers', label: 'Suppliers', icon: Truck },
    { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    ...(isAdmin ? [{ to: '/users', label: 'Team', icon: Users }] : []),
  ];

  return (
    <nav className="modern-navbar sticky top-0 z-30">
      <div className="navbar-inner mx-auto flex w-full max-w-[1600px] items-center justify-between gap-5 px-4 sm:px-6 xl:px-8">
        <Link className="brand-lockup flex shrink-0 items-center gap-3" to="/">
          <span className="brand-badge">
            <Boxes size={20} strokeWidth={2} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="brand-title">Stock<span className="brand-accent">Smart</span></span>
            <span className="brand-caption">INVENTORY INTELLIGENCE</span>
          </span>
        </Link>

        <button
          className="mobile-menu-toggle xl:hidden"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileMenuOpen}
          aria-controls="stocksmart-navigation"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div
          className={`navbar-content ${mobileMenuOpen ? 'is-open' : ''}`}
          id="stocksmart-navigation"
        >
          <div className="nav-links">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  className={({ isActive }) => `modern-nav-link${isActive ? ' active' : ''}`}
                  to={item.to}
                  end={item.end}
                  key={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon size={16} strokeWidth={1.8} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="profile-tools">
            <span className="live-indicator">
              <span className="live-dot" />
              WORKSPACE READY
            </span>
            <div className="profile-chip">
              <span className="user-avatar-circle">
                {(user?.first_name?.[0] || user?.username?.[0] || 'U').toUpperCase()}
              </span>
              <span className="profile-copy">
                <strong>{user?.first_name || user?.username || 'User'}</strong>
                <small>{role}</small>
              </span>
            </div>
            <button className="signout-button" onClick={handleLogout} type="button" title="Sign out">
              <LogOut size={15} />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
