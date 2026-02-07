import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext'; 
import { useNavigate } from 'react-router-dom';

const AddAnimal = () => {
  const { user } = useAuth(); 
  const navigate = useNavigate();
  
  const [image, setImage] = useState(null); 
  const [preview, setPreview] = useState(null); 
  
  const [formData, setFormData] = useState({
    species: 'Dog', 
    breed: '', 
    condition: '', 
    age: '', 
    description: '',
    contact: '',
    district: 'Colombo',
    town: 'Colombo 1-15' 
  });

  const districts = [
    "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo", "Galle", "Gampaha", 
    "Hambantota", "Jaffna", "Kalutara", "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", 
    "Mannar", "Matale", "Matara", "Moneragala", "Mullaitivu", "Nuwara Eliya", "Polonnaruwa", 
    "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya"
  ];

  const mainTowns = [
    "Colombo 1-15", "Dehiwala", "Mount Lavinia", "Moratuwa", "Kaduwela", "Maharagama", "Kesbewa", "Kolonnawa", 
    "Negombo", "Gampaha", "Veyangoda", "Wattala", "Ja-Ela", "Kadawatha", "Kelaniya", "Kiribathgoda",
    "Kandy", "Peradeniya", "Gampola", "Nawalapitiya", "Matale", "Dambulla", "Sigiriya",
    "Galle", "Hikkaduwa", "Karapitiya", "Matara", "Akuressa", "Weligama", "Hambantota", "Tangalle",
    "Jaffna", "Chunnakam", "Chavakachcheri", "Kilinochchi", "Mannar", "Vavuniya", "Mullaitivu",
    "Batticaloa", "Kattankudy", "Eravur", "Trincomalee", "Ampara", "Kalmunai",
    "Kurunegala", "Kuliyapitiya", "Pannala", "Puttalam", "Chilaw", "Marawila",
    "Anuradhapura", "Mihintale", "Polonnaruwa", "Kaduruwela", "Badulla", "Bandarawela", "Hali-Ela",
    "Ratnapura", "Balangoda", "Embilipitiya", "Kegalle", "Mawanella", "Warakapola"
  ];

  const handleImageChange = (e) => {
    const file = e.target.files[0];//user select karagnn file athrin palamuwenna check karanna
    if (file) {
      setImage(file);//thoragth file eka thwakalikaw thenpath karanawa
      setPreview(URL.createObjectURL(file)); //pinthuraya pennana eka thama kranne..pinthuraya sadaha thawakalika link ekakuth sadanwa
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      alert("Please upload a photo of the animal!");
      return;
    }

    // 🐾 FormData සෑදීම සහ දත්ත ඇතුළත් කිරීම
    const data = new FormData(); //akuru withrak backend  ekata yanwanwanm json format ek use krnwa,,mehidi pinthurth ywan nisa formData use karanwa    data.append('image', image); 
    data.append('species', formData.species);
    data.append('breed', formData.breed);
    data.append('condition', formData.condition);
    data.append('age', formData.age);
    data.append('description', formData.description);
    data.append('contact', formData.contact);
    data.append('district', formData.district); // 📍 District එක යන බව තහවුරු කරයි
    data.append('town', formData.town);         // 📍 Town එක යන බව තහවුරු කරයි
    data.append('image',image);
    data.append('postedBy', user?.userName || "Anonymous");

    try {
      const response = await fetch("http://localhost:5000/api/animals", {
        method: "POST",
        body: data 
      });

      if (response.ok) {
        alert("Animal Posted Successfully! 🐾");
        navigate('/adopt'); 
      } else {
        alert("Failed to post animal. Check your backend.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("Server error!");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formCard}>
        <h2 style={styles.title}>Post Abandoned Animal</h2>
        <p style={styles.subtitle}>Help an abandoned or helpless animal find a new owner.</p>
        
        <form onSubmit={handleSubmit}>
          <div style={styles.inputRow}>
            <div style={styles.inputGroup}>
              <label style={styles.labelStyle}>Species</label>
              <select 
                value={formData.species}
                onChange={(e) => setFormData({...formData, species: e.target.value})} 
                style={styles.input}
                required
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Bird">Bird</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.labelStyle}>Breed</label>
              <input 
                type="text" 
                placeholder="e.g. Normal" 
                style={styles.input} 
                value={formData.breed}
                onChange={(e) => setFormData({...formData, breed: e.target.value})} 
                required
              />
            </div>
          </div>

          <div style={styles.inputRow}>
            <div style={styles.inputGroup}>
              <label style={styles.labelStyle}>Condition</label>
              <input 
                type="text" 
                placeholder="e.g. Healthy" 
                style={styles.input} 
                value={formData.condition}
                onChange={(e) => setFormData({...formData, condition: e.target.value})} 
                required
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.labelStyle}>Approximate Age</label>
              <input 
                type="text" 
                placeholder="e.g. 3 month" 
                style={styles.input} 
                value={formData.age}
                onChange={(e) => setFormData({...formData, age: e.target.value})} 
                required
              />
            </div>
          </div>

          <div style={styles.section}>
            <label style={styles.labelStyle}>Description</label>
            <textarea 
              placeholder="Describe the situation..." 
              style={{...styles.input, height: '100px'}} 
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              required
            ></textarea>
          </div>

          <div style={styles.sectionHeader}>
            <h3 style={styles.sectionTitle}>Contact & Location</h3>
            <div style={styles.divider}></div>
          </div>
          
          <div style={styles.inputRow}>
            <div style={styles.inputGroup}>
              <label style={styles.labelStyle}>Your Name (Logged in as)</label>
              <input 
                type="text" 
                style={{...styles.input, backgroundColor: '#f3f4f6'}} 
                value={user?.userName || "Please Login"}
                readOnly
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.labelStyle}>Contact Number</label>
              <input 
                type="text" 
                placeholder="07x xxxxxxx" 
                style={styles.input} 
                value={formData.contact}
                onChange={(e) => setFormData({...formData, contact: e.target.value})} 
                required
              />
            </div>
          </div>

          <div style={styles.inputRow}>
            <div style={styles.inputGroup}>
              <label style={styles.labelStyle}>District</label>
              <select
                value={formData.district}
                onChange={(e) => setFormData({...formData, district: e.target.value})} 
                style={styles.input}
                required
              >
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.labelStyle}>Town</label>
              <select
                value={formData.town}//setFormdata magin daththa sahith mulu object ekam newatha satte ekaka save kranwa 
                onChange={(e) => setFormData({...formData, town: e.target.value})} //e.target value eka magin input box eka thula liya athii sampurna wachna mein laba gnnwa,,,form data magin ema object eka thuala athi daththa nomakaa elesama thaba gnnwa town ek athule
                style={styles.input}
                required
              >
                {mainTowns.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
 
          <div style={styles.imageSection}>
            <div style={styles.photoUpload} onClick={() => document.getElementById('fileInput').click()}>
              <input id="fileInput" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageChange} />
              {preview ? (
                <img src={preview} alt="Preview" style={styles.previewImg} />
              ) : (
                <div style={styles.uploadText}>
                  <p style={{fontSize: '24px', margin: '0'}}>📷</p>
                  <p style={{fontSize: '12px', margin: '5px 0 0'}}>Upload Photo</p>
                </div>
              )}
            </div>
          </div>

          <button type="submit" style={styles.postBtn}>Post Animal</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '40px 20px', minHeight: '100vh', marginTop: '10px' },
  formCard: { maxWidth: '700px', margin: '0 auto', backgroundColor: '#d0d4c5', padding: '40px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' },
  title: { textAlign: 'center', color: '#031a3b', fontSize: '28px', marginBottom: '10px' },
  subtitle: { textAlign: 'center', color: '#35383e', marginBottom: '40px' },
  inputRow: { display: 'flex', gap: '20px', marginBottom: '25px', flexWrap: 'wrap' },
  inputGroup: { flex: 1, minWidth: '280px' },
  section: { marginBottom: '25px' },
  labelStyle: { fontWeight: '600', fontSize: '14px', marginBottom: '8px', display: 'block', color: '#333' },
  input: { width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #c1c1c1', boxSizing: 'border-box', backgroundColor: '#fff' },
  sectionHeader: { marginBottom: '25px' },
  sectionTitle: { fontSize: '18px', margin: '30px 0 5px', color: '#111827', fontWeight: 'bold' },
  divider: { height: '1.5px', backgroundColor: '#a1a1a1', width: '100%', marginBottom: '10px' },
  imageSection: { display: 'flex', justifyContent: 'center', marginBottom: '30px' },
  photoUpload: { width: '180px', height: '220px', border: '2px dashed #fbbf24', borderRadius: '15px', backgroundColor: '#fffbeb', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  uploadText: { textAlign: 'center', color: '#b58900' },
  previewImg: { width: '100%', height: '100%', objectFit: 'cover' },
  postBtn: { width: '100%', padding: '15px', backgroundColor: '#fbbf24', color: '#111827', border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer' }
};

export default AddAnimal;
//react waldi array ekaka thiyena data ekin eka argena penwimat map kiyana eka use karal thiyenwa