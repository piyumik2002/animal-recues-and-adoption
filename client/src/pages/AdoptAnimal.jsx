import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

const AdoptAnimal = () => {
  const { user } = useAuth(); 
  const navigate = useNavigate();

  const [animals, setAnimals] = useState([]); 
  const [filteredAnimals, setFilteredAnimals] = useState([]); 
  const [windowWidth, setWindowWidth] = useState(window.innerWidth); // 📱 තිරයේ පළල මැනීම

  const [filters, setFilters] = useState({
    species: '',
    district: '',
    town: ''
  });

  const speciesList = ["Dog", "Cat", "Bird", "Other"];
  const districts = ["Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo", "Galle", "Gampaha", "Hambantota", "Jaffna", "Kalutara", "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar", "Matale", "Matara", "Moneragala", "Mullaitivu", "Nuwara Eliya", "Polonnaruwa", "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya"];
  const towns = ["Colombo 1-15", "Dehiwala", "Mount Lavinia", "Moratuwa", "Kaduwela", "Maharagama", "Kesbewa", "Kolonnawa", "Negombo", "Gampaha", "Veyangoda", "Wattala", "Ja-Ela", "Kadawatha", "Kelaniya", "Kiribathgoda", "Kandy", "Peradeniya", "Gampola", "Nawalapitiya", "Matale", "Dambulla", "Sigiriya", "Galle", "Hikkaduwa", "Karapitiya", "Matara", "Akuressa", "Weligama", "Hambantota", "Tangalle", "Jaffna", "Chunnakam", "Chavakachcheri", "Kilinochchi", "Mannar", "Vavuniya", "Mullaitivu", "Batticaloa", "Kattankudy", "Eravur", "Trincomalee", "Ampara", "Kalmunai", "Kurunegala", "Kuliyapitiya", "Pannala", "Puttalam", "Chilaw", "Marawila", "Anuradhapura", "Mihintale", "Polonnaruwa", "Kaduruwela", "Badulla", "Bandarawela", "Hali-Ela", "Ratnapura", "Balangoda", "Embilipitiya", "Kegalle", "Mawanella", "Warakapola"];

  useEffect(() => {
    // තිරය Resize කරන විට පළල Update කිරීම
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);

    fetch("http://localhost:5000/api/animals")
      .then(res => res.json())
      .then(data => {
        setAnimals(data);
        setFilteredAnimals(data);
      })
      .catch(err => console.error("Error fetching data:", err));

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let result = animals;
    if (filters.species) result = result.filter(a => a.species === filters.species);
    if (filters.district) result = result.filter(a => a.district === filters.district);
    if (filters.town) result = result.filter(a => a.town === filters.town);
    setFilteredAnimals(result);
  }, [filters, animals]);

  const handleDelete = async (animal) => {
    if (!user) {
      alert("Please login to perform this action.");
      navigate('/login');
      return;
    }
    const currentUserName = user.userName?.toLowerCase().trim();
    const postOwnerName = animal.postedBy?.toLowerCase().trim();

    if (currentUserName !== postOwnerName) {
      alert("Unauthorized: You can only delete your own posts!");
      return;
    }

    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        const response = await fetch("http://localhost:5000/api/animals/" + animal._id, {
          method: 'DELETE',
        });
        if (response.ok) {
          alert("Post deleted successfully!");
          const updatedAnimals = animals.filter(a => a._id !== animal._id);
          setAnimals(updatedAnimals);
        } else {
          alert("Failed to delete. Server error.");
        }
      } catch (err) {
        alert("Server error while deleting.");
      }
    }
  };

  const isMobile = windowWidth <= 768; // Mobile ද නැද්ද කියා තීරණය කිරීම

  return (
    <div style={styles.pageWrapper}>
      <div style={{...styles.headerSection, padding: isMobile ? '80px 20px 40px' : '60px 30px 60px'}}>
        <h1 style={{...styles.mainTitle, fontSize: isMobile ? '28px' : '42px'}}>FIND YOUR NEW PET</h1>
        <p style={styles.subTitleText}>Browse Through Our List Of Rescued Animals Waiting For A Loving Home.</p>
      </div>

      <div style={styles.contentContainer}>
        <div style={styles.filterCard}>
          <div style={styles.filterHeader}>
            <span role="img" aria-label="search">🔍</span> <strong>Filter Animals</strong>
          </div>
          <div style={{...styles.filterGrid, flexDirection: isMobile ? 'column' : 'row'}}>
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Species</label>
              <select 
                style={styles.filterSelect}
                value={filters.species}
                onChange={(e) => setFilters({...filters, species: e.target.value})}
              >
                <option value="">Select Species</option>
                {speciesList.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>District</label>
              <select 
                style={styles.filterSelect}
                value={filters.district}
                onChange={(e) => setFilters({...filters, district: e.target.value})}
              >
                <option value="">All Districts</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Town</label>
              <select 
                style={styles.filterSelect}
                value={filters.town}
                onChange={(e) => setFilters({...filters, town: e.target.value})}
              >
                <option value="">All Towns</option>
                {towns.map(t => <option key={t} value={t}>{t}</option>)}
              </select> 
            </div>
            <button 
              onClick={() => setFilters({species: '', district: '', town: ''})}
              style={{...styles.resetBtn, width: isMobile ? '100%' : 'auto'}}
            >
              Clear Filters
            </button>
          </div>
        </div>

        <div style={{
          ...styles.cardGrid, 
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(280px, 1fr))'
        }}>
          {filteredAnimals.length > 0 ? (
            filteredAnimals.map(animal => (
              <div key={animal._id} style={styles.animalCard}>
                <div style={styles.imageContainer}>
                  <img 
                    src={`http://localhost:5000/uploads/${animal.image}`} 
                    alt="Animal" 
                    style={styles.cardImg}
                    onError={(e) => { e.target.src = "https://via.placeholder.com/300x200?text=No+Image"; }}
                  />
                </div>
                <div style={styles.cardContent}>
                  <h3 style={styles.animalName}>{animal.breed || animal.species}</h3>
                  <p style={styles.locationText}>📍 {animal.town}, {animal.district}</p>
                  <p style={styles.postedByText}>Posted by: {animal.postedBy}</p>
                  
                  <div style={styles.buttonGroup}>
                    <button 
                      onClick={() => navigate(`/animals/${animal._id}`)} 
                      style={styles.detailsBtn}
                    >
                      More Details
                    </button>
                    <button 
                      onClick={() => handleDelete(animal)}
                      style={styles.deleteBtn}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p style={{textAlign: 'center', width: '100%', color: '#6b7280', marginTop: '50px', fontSize: '18px'}}>
              No animals found matching your filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// --- ✨ CSS Styles (Updated for Responsiveness) ---10px 30px 60px
const styles = {
  pageWrapper: { backgroundColor: 'rgb(183, 207, 231)', minHeight: '100vh' },
  headerSection: { textAlign: 'center', backgroundColor: '#bac0d9', borderBottom: '10px solid #e5e7eb' },
  mainTitle: { fontWeight: '900', color: '#03153b', margin: 0 },
  subTitleText: { fontSize: '16px', color: '#35383e', marginTop: '10px', padding: '0 10px' },
  contentContainer: { maxWidth: '1200px', padding: '0px 15px', margin: '0 auto',marginTop: '0px' },
  filterCard: { 
    backgroundColor: 'white', padding: '20px', borderRadius: '12px', marginTop: '-30px', 
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)', border: '1px solid #e5e7eb', zIndex: 10
  },
  filterHeader: { fontSize: '18px', marginBottom: '15px', color: '#111827' },
  filterGrid: { display: 'flex', gap: '15px', alignItems: 'stretch' },
  filterGroup: { flex: 1, display: 'flex', flexDirection: 'column' },
  filterLabel: { fontSize: '14px', marginBottom: '5px', color: '#6b7280', fontWeight: '600' },
  filterSelect: { padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '15px', color: '#374151', cursor: 'pointer' },
  resetBtn: { padding: '12px 20px', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', color: '#4b5563', marginTop: '5px' },
  cardGrid: { display: 'grid', gap: '20px', marginTop: '40px' },
  animalCard: { backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' },
  imageContainer: { height: '200px', width: '100%', backgroundColor: '#f3f4f6' },
  cardImg: { width: '100%', height: '100%', objectFit: 'cover' },
  cardContent: { padding: '20px' },
  animalName: { fontSize: '20px', fontWeight: 'bold', color: '#111827', margin: '0 0 8px 0' },
  locationText: { color: '#6b7280', fontSize: '14px', marginBottom: '5px' },
  postedByText: { color: '#9ca3af', fontSize: '12px', marginBottom: '15px' },
  buttonGroup: { display: 'flex', flexDirection: 'column', gap: '10px' },
  detailsBtn: { width: '100%', padding: '12px', backgroundColor: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' },
  deleteBtn: { width: '100%', padding: '10px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' },
};

export default AdoptAnimal;