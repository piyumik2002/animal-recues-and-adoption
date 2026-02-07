import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState(''); //useState,login page ekata dena email password thawakalikawa mathak thaba genima 
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); //submit karana wita refresh wima walakwanawa
    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      //data huwamaru karanne mee fetch eka use karal
      //method: "POST": මෙයින් කියන්නේ අපි දත්ත "යවනවා" (Send) කියන එකයි
      //headers: අපි යවන්නේ JSON වර්ගයේ දත්ත බව හඳුන්වා දෙනවා.
      //body: JSON.stringify({ email, password }): පරිශීලකයා ටයිප් කළ Email සහ Password එක JSON එකක් බවට හරවා Backend එකට යවනවා.

      const data = await response.json();

      if (response.ok) {
        alert("Login Successful!");
        login(data); //laba dena response eka hrinm context eke save karagnnwa
        
        setEmail('');
        setPassword('');
        
        navigate('/'); 
      } else {
        alert(data.error || "Invalid credentials!");
      }
    } catch (err) {
     console.error("Login error:", err);
      alert("Server error! Please try again later.");
    }
    
  };

  return (
    <div style={authStyles.fullPage}>
      <div style={authStyles.authCard}>
        <h1 style={authStyles.title}>Welcome Back</h1>
        <p style={authStyles.subtitle}>Enter your credentials to access your account</p>
        
        <form onSubmit={handleLogin}>
          <div style={authStyles.inputGroup}>
            <label style={authStyles.label}>Email</label>
            <input 
              type="email" 
              value={email} // value එක එකතු කිරීමෙන් form එක reset වීම සහතික වේalert("Server error!");
              placeholder="enter email" 
              style={authStyles.input} 
              required
              onChange={(e) => setEmail(e.target.value)}//api akuru type karana wita eka argen kalin kiypu useState ekata denawa
              autoComplete="new-password"
            />
          </div>
          <div style={authStyles.inputGroup}>
            <label style={authStyles.label}>Password</label>
            <input 
              type="password" 
              value={password} // value එක එකතු කිරීමෙන් form එක reset වීම සහතික වේ
              placeholder="enter password" 
              style={authStyles.input} 
              required
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
          </div>
          <div style={{textAlign: 'right', marginBottom: '20px'}}>
             <a href="#" style={authStyles.smallLink}>Forgot Password?</a>
          </div>
          <button type="submit" style={authStyles.primaryBtn}>Sign In</button>
        </form>
        
        <p style={authStyles.footerText}>
          Don't have an account? <Link to="/register" style={authStyles.link}>Create an account</Link>
        </p>
      </div>
    </div>
  );
};

// --- Styles (CSS-in-JS) ---
// 👇 මෙතන තිබුණු වැරදි අකුරු ටික අයින් කළා
const authStyles = {
  fullPage: {
    
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  authCard: {
    backgroundColor: '#f8fafc',
    padding: '40px',
    borderRadius: '24px',
    width: '90%',
    maxWidth: '450px',
    textAlign: 'center',
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
  },
  title: { fontSize: '32px', fontWeight: '800', color: '#1e293b', marginBottom: '10px' },
  subtitle: { color: '#64748b', marginBottom: '30px', fontSize: '14px' },
  inputGroup: { textAlign: 'left', marginBottom: '20px' },
  label: { display: 'block', marginBottom: '8px', fontWeight: '600', color: '#334155' },
  input: {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    fontSize: '14px',
    boxSizing: 'border-box'
  },
  primaryBtn: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#f59e0b', // තැඹිලි පැහැති button එක
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontWeight: 'bold',
    fontSize: '16px',
    cursor: 'pointer',
    marginBottom: '20px'
  },
  footerText: { color: '#64748b', fontSize: '14px' },
  link: { color: '#0f172a', fontWeight: 'bold', textDecoration: 'none' },
  smallLink: { color: '#1e293b', fontSize: '12px', textDecoration: 'none' }
};

export default Login;