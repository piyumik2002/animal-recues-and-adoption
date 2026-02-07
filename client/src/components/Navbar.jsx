import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // 📱 Mobile මෙනු එක පාලනය කිරීමට සහ තිරයේ පළල මැනීමට State භාවිතා කරයි
  const [isOpen, setIsOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false); 
    navigate('/login');
  };

  const isMobile = windowWidth <= 768;

  return (
    <nav className="navbar" style={styles.navbar}>
      <h2 className="logo" style={styles.logo}>Animal Rescue</h2>

      {/* 🍔 Hamburger Icon - මෙය පෙනෙන්නේ Mobile එකේදී පමණි */}
      {isMobile && (
        <div style={styles.hamburger} onClick={() => setIsOpen(!isOpen)}>
          <div style={isOpen ? styles.bar1_open : styles.bar}></div>
          <div style={isOpen ? styles.bar2_open : styles.bar}></div>
          <div style={isOpen ? styles.bar3_open : styles.bar}></div>
        </div>
      )}

      <ul className="nav-links" style={{
        ...styles.navLinks,
        ...(isMobile ? (isOpen ? styles.navLinksMobileOpen : styles.navLinksMobileClosed) : {})
      }}>
        <li style={styles.navItem}><Link to="/" style={styles.link} onClick={() => setIsOpen(false)}>Home</Link></li>
        <li style={styles.navItem}><Link to="/add" style={styles.link} onClick={() => setIsOpen(false)}>Post Animal</Link></li>
        <li style={styles.navItem}><Link to="/adopt" style={styles.link} onClick={() => setIsOpen(false)}>Adopt Animal</Link></li>

        {user ? (
          <li style={styles.navItem}>
            <button 
              onClick={handleLogout} 
              className="nav-item-btn"
              style={navLinkButtonStyle}
            >
              Logout
            </button>
          </li>
        ) : (
          <li style={styles.navItem}><Link to="/login" style={styles.link} onClick={() => setIsOpen(false)}>Login / Register</Link></li>
        )}
      </ul>
    </nav>
  );
};

// ඔබ ලබාදුන් මුල් Style එකම භාවිතා කර ඇත
const navLinkButtonStyle = {
  background: 'none',
  border: 'none',
  color: 'white',
  font: 'inherit',
  cursor: 'pointer',
  padding: 0,
  textDecoration: 'none'
};

// --- ✨ Responsive Inline Styles (කිසිදු පවතින Style එකක් වෙනස් නොකර එකතු කරන ලදී) ---
const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '30px 30px',
    backgroundColor: '#003366', // Navbar පසුබිම් වර්ණය (ඔබේ කැමැත්ත පරිදි වෙනස් කරන්න)
    color: 'white',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  logo: {
    margin: 0,
    fontSize: '24px'
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    margin: 0,
    padding: 0,
    gap: '20px',
    alignItems: 'center'
  },
  navItem: {
    display: 'inline-block'
  },
  link: {
    color: 'white',
    textDecoration: 'none'
  },
  // 📱 Mobile Styles
  navLinksMobileClosed: {
    display: 'none'
  },
  navLinksMobileOpen: {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    top: '100%',
    left: 0,
    width: '100%',
    backgroundColor: '#11356b',
    padding: '20px 0',
    gap: '15px',
    boxShadow: '0 5px 10px rgba(0,0,0,0.2)'
  },
  hamburger: {
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  bar: {
    width: '25px',
    height: '3px',
    backgroundColor: 'white',
    transition: '0.3s'
  },
  bar1_open: { width: '25px', height: '3px', backgroundColor: 'white', transform: 'rotate(45deg) translate(5px, 6px)', transition: '0.3s' },
  bar2_open: { opacity: 0, transition: '0.3s' },
  bar3_open: { width: '25px', height: '3px', backgroundColor: 'white', transform: 'rotate(-45deg) translate(5px, -6px)', transition: '0.3s' }
};

export default Navbar;