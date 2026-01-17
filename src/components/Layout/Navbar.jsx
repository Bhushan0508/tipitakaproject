import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Book, PenTool, User, Menu } from 'lucide-react';
import Button from '../Shared/Button';

const Navbar = () => {
  const navItems = [
    { name: 'Library', path: '/library', icon: <Book size={18} /> },
    { name: 'Workspace', path: '/workspace', icon: <PenTool size={18} /> },
    { name: 'Review', path: '/review', icon: null },
    { name: 'Discuss', path: '/discuss', icon: null },
  ];

  const headerStyle = {
    backgroundColor: 'var(--color-bg-paper)',
    borderBottom: '1px solid var(--color-border)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  };

  const containerStyle = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 1rem',
    height: '4rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const logoStyle = {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'var(--color-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  };

  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        {/* Logo */}
        <Link to="/" style={logoStyle}>
          <span style={{ color: 'var(--color-accent)' }}>☸</span> Tipitaka Project
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                fontWeight: isActive ? 600 : 400,
                fontSize: '0.95rem',
              })}
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={20} color="var(--color-text-muted)" style={{ position: 'absolute', left: '0.75rem' }} />
            <input 
              type="text" 
              placeholder="Search Tipitaka..." 
              style={{
                padding: '0.5rem 1rem 0.5rem 2.5rem',
                borderRadius: '2rem',
                border: '1px solid var(--color-border)',
                fontFamily: 'var(--font-sans)',
                outline: 'none',
                width: '200px',
                transition: 'width 0.2s',
              }}
              onFocus={(e) => e.target.style.width = '300px'}
              onBlur={(e) => e.target.style.width = '200px'}
            />
          </div>
          <Link to="/profile">
             <Button variant="ghost" size="sm" style={{ gap: '0.5rem' }}>
               <User size={20} />
               <span>Login</span>
             </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
