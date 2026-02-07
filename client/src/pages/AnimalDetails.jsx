import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const AnimalDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // සර්වර් එකෙන් සියලුම සතුන්ගේ දත්ත ගෙන අදාළ ID එක ඇති සතා සොයා ගැනීම
    fetch(`http://localhost:5000/api/animals`)
      .then(res => res.json())
      .then(data => {
        const found = data.find(a => a._id === id);
        setAnimal(found);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching details:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={styles.loading}>Loading Details...</div>;
  if (!animal) return <div style={styles.loading}>Details not found!</div>;

  // ✅ WhatsApp හරහා සම්බන්ධ වීමට Link එක සෑදීම
  const handleWhatsAppChat = () => {
    if (!animal.contact) {
      alert("Contact number not available!");
      return;
    }

    // ශ්‍රී ලංකාවේ අංකයක් නම් (07...) මුලට 94 එකතු කිරීම
    let formattedNumber = animal.contact.trim().replace(/^0/, '94');
    
    // ස්වයංක්‍රීයව ලියැවෙන පණිවිඩය
    const message = `Hello, I saw your post about the ${animal.breed || animal.species} in ${animal.town} on the Pet Adoption App. Is it still available?`;
    const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;

    // WhatsApp Web හෝ App එක අලුත් Tab එකක විවෘත කිරීම
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        
        {/* 📸 සතාගේ පින්තූරය */}
        <div style={styles.imageCard}>
          <img 
            src={`http://localhost:5000/uploads/${animal.image}`} 
            alt="Animal" 
            style={styles.mainImg}
            onError={(e) => { e.target.src = "https://via.placeholder.com/800x500?text=No+Image+Available"; }}
          />
        </div>

        {/* 🐾 සතාගේ ප්‍රධාන විස්තර (Animal Info) */}
        <div style={styles.detailsCard}>
          <h1 style={styles.animalTitle}>{animal.breed || animal.species}</h1>
          <span style={styles.statusBadge}>{animal.condition}</span>
          
          <div style={styles.infoGrid}>
            <div style={styles.infoItem}><strong>Species:</strong> {animal.species}</div>
            <div style={styles.infoItem}><strong>Age:</strong> {animal.age}</div>
            <div style={styles.infoItem}><strong>District:</strong> {animal.district}</div>
            <div style={styles.infoItem}><strong>Town:</strong> {animal.town}</div>
          </div>

          <div style={styles.descriptionSection}>
            <h3 style={styles.sectionTitle}>About this pet</h3>
            <p style={styles.descriptionText}>{animal.description}</p>
          </div>
        </div>

        {/* 👤 අයිතිකරුගේ විස්තර සහ සන්නිවේදන බොත්තම් */}
        <div style={styles.ownerCard}>
          <h3 style={styles.sectionTitleWhite}>Contact Information</h3>
          <div style={styles.ownerInfo}>
             <p style={styles.ownerText}><strong>Posted By:</strong> {animal.postedBy}</p>
             <p style={styles.ownerText}><strong>Contact Number:</strong> {animal.contact}</p>
          </div>
          
          <div style={styles.buttonGroup}>
            {/* 📞 Call Button */}
            <a href={`tel:${animal.contact}`} style={styles.callBtn}>
               <span style={{marginRight: '10px'}}>📞</span> Call Owner Now
            </a>

            {/* 💬 WhatsApp Button */}
            <button onClick={handleWhatsAppChat} style={styles.whatsappBtn}>
              <span style={{marginRight: '10px'}}>💬</span> Contact via WhatsApp
            </button>
          </div>
        </div>

        {/* ⬅️ පිටුවේ පහළින්ම ඇති Back බොත්තම */}
        <div style={{textAlign: 'center', marginTop: '30px'}}>
            <button onClick={() => navigate('/adopt')} style={styles.backBtn}>
              ⬅ Back to Adopt Page
            </button>
        </div>

      </div>
    </div>
  );
};

// --- ✨ CSS Styles ---
const styles = {
  pageWrapper: { backgroundColor: '#bbd6f2', minHeight: '100vh', padding: '30px 20px 60px' },
  container: { maxWidth: '800px', margin: '0 auto' },
  
  imageCard: { 
    width: '100%', height: '450px', borderRadius: '30px', overflow: 'hidden', 
    boxShadow: '0 20px 40px rgba(0,0,0,0.15)', marginBottom: '30px', backgroundColor: '#fff' 
  },
  mainImg: { width: '100%', height: '100%', objectFit: 'cover' },

  detailsCard: { 
    backgroundColor: '#eff0e9', padding: '20px', borderRadius: '30px', 
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)', marginBottom: '25px' 
  },
  animalTitle: { fontSize: '42px', fontWeight: '800', color: '#1e293b', margin: '0 0 10px 0' },
  statusBadge: { 
    display: 'inline-block', padding: '8px 20px', backgroundColor: '#fbbf24', 
    color: '#1e293b', borderRadius: '50px', fontWeight: 'bold', fontSize: '14px', marginBottom: '25px' 
  },
  infoGrid: { 
    display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', 
    padding: '25px 0', borderTop: '1.5px solid #99999e', borderBottom: '1.5px solid #99999e' 
  },
  infoItem: { fontSize: '17px', color: '#475569' },

  descriptionSection: { marginTop: '25px' },
  sectionTitle: { fontSize: '22px', color: '#1e293b', marginBottom: '12px', fontWeight: 'bold' },
  sectionTitleWhite: { fontSize: '22px', color: '#f4f3f3', marginBottom: '15px', fontWeight: 'bold' },
  descriptionText: { color: '#64748b', lineHeight: '1.8', fontSize: '16.5px' },

  ownerCard: { 
    backgroundColor: '#0f172a', padding: '40px', borderRadius: '30px', 
    color: 'white', textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' 
  },
  ownerInfo: { marginBottom: '25px' },
  ownerText: { fontSize: '18px', margin: '8px 0', opacity: '0.9' },
  
  buttonGroup: { display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center' },

  callBtn: { 
    display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', maxWidth: '350px', 
    padding: '15px', backgroundColor: '#10b981', color: 'white', borderRadius: '15px', 
    textDecoration: 'none', fontWeight: 'bold', fontSize: '18px', transition: '0.3s transform'
  },

  whatsappBtn: { 
    width: '100%', maxWidth: '350px', padding: '15px', backgroundColor: '#25D366', 
    color: 'white', border: 'none', borderRadius: '15px', fontWeight: 'bold', 
    fontSize: '18px', cursor: 'pointer', display: 'flex', justifyContent: 'center', 
    alignItems: 'center', transition: '0.3s transform'
  },

  backBtn: { 
    padding: '12px 30px', backgroundColor: 'transparent', color: '#1e293b', 
    border: '2px solid #1e293b', borderRadius: '15px', fontWeight: 'bold', cursor: 'pointer' 
  },
  loading: { textAlign: 'center', padding: '100px', fontSize: '22px', fontWeight: 'bold', color: '#1e293b' }
};

export default AnimalDetails;