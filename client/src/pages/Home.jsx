import { useNavigate, Link } from "react-router-dom";
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext'; 

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); 

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;

  const handleProtectedNavigation = (path) => {
    if (user) {
      navigate(path); 
    } else {
      alert("Please login to access this feature!"); 
      navigate('/login');
    }
  };

  return (
    <div style={styles.pageContainer}>
      {/* 1. Hero Section */}
      <div style={{
        ...styles.heroSection,
        margin: isMobile ? '70px 20px 20px' : '30px 90px 40px', 
        borderRadius: isMobile ? '40px' : '100px 90px',
        padding: isMobile ? '40px 20px' : '60px 20px'
      }}>
        <h1 style={{
          ...styles.heroTitle,
          fontSize: isMobile ? '24px' : '48px'
        }}>Welcome to AnimalRescue</h1>
        <p style={styles.heroSubtitle}>
          Help Abandoned Animals Find Loving Homes. Browse Adoptable Pets Or Post An Animal In Need.
        </p>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: isMobile ? '10px' : '20px',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: 'center'
        }}>
          <button 
            onClick={() => handleProtectedNavigation('/add')} 
            style={{...styles.primaryBtn, width: isMobile ? '80%' : 'auto'}}
          >
            Post Animal
          </button>
          <button 
            onClick={() => handleProtectedNavigation('/adopt')} 
            style={{...styles.primaryBtn, width: isMobile ? '80%' : 'auto'}}
          >
            Adopt Animal
          </button>
        </div>
      </div>

      {/* 2. Feature Boxes */}
      <div style={styles.featureGrid}>
        <div style={styles.featureBox}>
          <h3 style={styles.featureTitle}>Discover Pets</h3>
          <p style={styles.featureText}>Find dogs, cats, birds, and more near your location.</p>
        </div>

        <div style={styles.featureBox}>
          <h3 style={styles.featureTitle}>Easy Posting</h3>
          <p style={styles.featureText}>Share details and photos to help animals get adopted.</p>
        </div>

        <div style={styles.featureBox}>
          <h3 style={styles.featureTitle}>Safe Adoption</h3>
          <p style={styles.featureText}>Contact rescuers directly and confirm adoption safely.</p>
        </div>
      </div>

        <div style={styles.copyright}>
          <p>© {new Date().getFullYear()} AnimalRescue. All Rights Reserved.</p>
        </div>
      </div>
  );
};

// --- CSS Styles ---
const styles = {
  pageContainer: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  heroSection: {
    textAlign: 'center',
    padding: '60px 20px',
    backgroundColor: '#bac0d9',
    border: '10px solid #e5e7eb'
  },
  heroTitle: { fontWeight: '900', color: '#15106b', marginBottom: '10px' },
  heroSubtitle: { fontSize: '18px', color: '#35383e', maxWidth: '700px', margin: '0 auto 30px' },
  primaryBtn: {
    backgroundColor: '#111827',
    color: 'white',
    padding: '12px 25px',
    borderRadius: '8px',
    border: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
    minWidth: '150px'
  },
  featureGrid: { 
    display: 'flex', 
    justifyContent: 'center', 
    gap: '20px', 
    padding: '0 20px 80px', // Footer එකට උඩින් හිඩැසක් තැබීමට
    flexWrap: 'wrap',
    flex: 1 // අන්තර්ගතය අඩු පිටුවලත් Footer එක පහළම තබා ගැනීමට
  },
  featureBox: {
    backgroundColor: '#f4f7c9',
    border: '1px solid #fbbf24', 
    borderRadius: '12px',
    padding: '25px',
    flex: '1',
    minWidth: '280px',
    maxWidth: '350px',
    textAlign: 'left',
    boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
  },
  featureTitle: { fontSize: '20px', fontWeight: 'bold', color: '#111827', marginBottom: '10px' },
  featureText: { color: '#4b5563', fontSize: '15px', lineHeight: '1.5' },

  // --- Footer Styles ---
  footer: {
    backgroundColor: '#111827',
    color: '#d1d5db',
    padding: '50px 20px 20px',
    marginTop: 'auto'
  },
  footerContainer: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    gap: '40px',
    textAlign: 'left'
  },
  footerSection: {
    flex: 1,
    minWidth: '200px'
  },
  footerLogo: {
    color: '#fbbf24',
    fontSize: '22px',
    marginBottom: '15px'
  },
  footerAbout: {
    fontSize: '14px',
    lineHeight: '1.6'
  },
  footerHeading: {
    color: 'white',
    fontSize: '18px',
    marginBottom: '20px'
  },
  footerLinks: {
    listStyle: 'none',
    padding: 0,
    margin: 0
  },
  footerLink: {
    color: '#d1d5db',
    textDecoration: 'none',
    fontSize: '14px',
    display: 'block',
    marginBottom: '10px',
    transition: 'color 0.3s'
  },
  footerText: {
    fontSize: '14px',
    marginBottom: '10px'
  },
  copyright: {
    marginTop: '0px',
    paddingTop: '0px',
    textAlign: 'center',
    Color:'white',
    fontSize: '20px'
  }
};

export default Home;