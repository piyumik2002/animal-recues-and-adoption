import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; // Navigate එකතු කළා
import { useAuth, AuthProvider } from './context/AuthContext';
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddAnimal from "./pages/AddAnimal";
import AdoptAnimal from "./pages/AdoptAnimal";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AnimalDetails from "./pages/AnimalDetails";

// 🔐 ආරක්ෂිත පිටු සඳහා Component එක
const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  // user කෙනෙක් සිටී නම් පිටුව පෙන්වයි, නැත්නම් Login පිටුවට යොමු කරයි
  return user ? children : <Navigate to="/login" />; 
};

function App() {
  return (
    <AuthProvider> {/* AuthContext එකෙන් App එක වට කළ යුතුය */}
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* ඕනෑම කෙනෙකුට පෙනෙන පිටු */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/animals/:id" element={<AnimalDetails />} />
          

          {/* 🔒 ලොග් වූ අයට පමණක් පෙනෙන ආරක්ෂිත පිටු */}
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