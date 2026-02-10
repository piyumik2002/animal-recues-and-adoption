import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

     
  useEffect(() => {
    const savedUser = localStorage.getItem('loggedUser');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);


  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('loggedUser', JSON.stringify(userData));
  };

 const logout = () => {
    setUser(null);
    localStorage.removeItem('loggedUser'); 
  };


  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

