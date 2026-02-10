import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; // Navigate එකතු කළා
import { useAuth, AuthProvider } from './context/AuthContext';
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddAnimal from "./pages/AddAnimal";
import AdoptAnimal from "./pages/AdoptAnimal";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AnimalDetails from "./pages/AnimalDetails";


const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  
  return user ? children : <Navigate to="/login" />; 
};

function App() {
  return (
    <AuthProvider> 
      <BrowserRouter>
        <Navbar />
        <Routes>
          
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/animals/:id" element={<AnimalDetails />} />
          

          
          <Route path="/add" element={
            <PrivateRoute>
              <AddAnimal />
            </PrivateRoute>
          } />
          
          <Route path="/adopt" element={
            <PrivateRoute>
              <AdoptAnimal />
            </PrivateRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;