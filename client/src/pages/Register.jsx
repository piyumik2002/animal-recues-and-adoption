import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ userName: '', email: '', password: '' });
  const navigate = useNavigate();  //meka react router kiyana laibarary eka use karal page athara huwamaru wenn use karanwa

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration Successful!");
        // සාර්ථක වූ පසු Form එක හිස් කිරීම
        setFormData({ userName: '', email: '', password: '' });
        navigate('/login');
      } else {
        alert(data.error || "Registration Failed!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Backend එකට සම්බන්ධ විය නොහැක!");
    }
  };

  return (
    <div style={authStyles.fullPage}>
      <div style={authStyles.authCard}>
        <h1 style={authStyles.title}>Create Account</h1>
        <p style={authStyles.subtitle}>Join our community to help animals</p>
        
        <form onSubmit={handleRegister}>
          <div style={authStyles.inputGroup}>
            <label style={authStyles.label}>User Name</label>
            <input 
              type="text" 
              // ✅ වැදගත්: value එක එකතු කිරීමෙන් Logout වූ පසු දත්ත මැකී යයි
              value={formData.userName} //input eke warthamana agy pennanwa
              placeholder="Enter name" 
              style={authStyles.input} 
              required //form eke inputt karana then hiswa thiyenn be
              onChange={(e) => setFormData({...formData, userName: e.target.value})}
              autoComplete="new-password"
            />
          </div>
          <div style={authStyles.inputGroup}>
            <label style={authStyles.label}>Email Address</label>
            <input 
              type="email" 
              // ✅ value එක සම්බන්ධ කිරීම
              value={formData.email}
              placeholder="Enter email" 
              style={authStyles.input} 
              required
              onChange={(e) => setFormData({...formData, email: e.target.value})}//target value eken karanne aluthen type karana wachna akuru mein laba gnnwa
              autoComplete="new-password"
            />
          </div>
          <div style={authStyles.inputGroup}>
            <label style={authStyles.label}>Password</label>
            <input 
              type="password" 
              // ✅ value එක සම්බන්ධ කිරීම
              value={formData.password}
              placeholder="Enter password" 
              style={authStyles.input} 
              required
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              autoComplete="new-password"
            />
          </div>
          <button type="submit" style={authStyles.primaryBtn}>Register</button>
        </form>
        
        <p style={authStyles.footerText}>
          Already have an account? <Link to="/login" style={authStyles.link}>Login</Link>
        </p>
      </div>
    </div>
  );
};

// Styles (පින්තූරයේ අයුරින්ම පවතිනු ඇත)
const authStyles = {
  fullPage: {
   
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Arial, sans-serif'
  },
  authCard: {
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '24px',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center',
    boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
  },
  title: { fontSize: '28px', fontWeight: 'bold', color: '#1e293b', marginBottom: '10px' },
  subtitle: { color: '#64748b', marginBottom: '25px', fontSize: '14px' },
  inputGroup: { textAlign: 'left', marginBottom: '15px' },
  label: { display: 'block', marginBottom: '5px', fontWeight: '600', color: '#334155', fontSize: '14px' },
  input: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    boxSizing: 'border-box'
  },
  primaryBtn: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#f59e0b',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px'
  },
  footerText: { marginTop: '20px', fontSize: '14px', color: '#64748b' },
  link: { color: '#1e293b', fontWeight: 'bold', textDecoration: 'none' }
};

export default Register;