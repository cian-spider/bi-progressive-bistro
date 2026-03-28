import React from 'react'

const WhatsAppIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const MapPinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
)

const PhoneIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"></path>
  </svg>
)

const ClockIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
)

const menuItems = [
  { category: 'Appetizer', name: 'Bruschetta Trio', description: 'Tomato basil, mushroom, and olive bruschetta with balsamic glaze', price: 'Rp 48.000', image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&q=80' },
  { category: 'Main', name: 'Grilled Salmon Fillet', description: 'Atlantic salmon with lemon butter sauce and seasonal vegetables', price: 'Rp 125.000', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80' },
  { category: 'Main', name: 'Beef Tenderloin', description: 'Premium tenderloin steak with red wine reduction and mash', price: 'Rp 155.000', image: 'https://images.unsplash.com/photo-1546833999-877b37c2e5c6?w=600&q=80' },
  { category: 'Pasta', name: 'Seafood Linguine', description: 'Fresh linguine with prawns, calamari, and cherry tomato sauce', price: 'Rp 95.000', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80' },
  { category: 'Dessert', name: 'Tiramisu', description: 'Classic Italian tiramisu with espresso-soaked ladyfingers', price: 'Rp 45.000', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80' },
  { category: 'Beverage', name: 'Fresh Fruit Smoothie', description: 'Seasonal tropical fruits blended with yogurt and honey', price: 'Rp 35.000', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&q=80' },
]

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', alt: 'Bistro Interior' },
  { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80', alt: 'Dining' },
  { src: 'https://images.unsplash.com/photo-1485963631004-f2f00b1d6606?w=400&q=80', alt: 'Wine' },
  { src: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80', alt: 'Dessert' },
  { src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80', alt: 'Bar' },
]

function App() {
  const whatsappNumber = '6282150271737'
  const whatsappMessage = encodeURIComponent('Halo Bi Progressive Bistro! Saya ingin reservasi meja.')
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <a href="#" className="navbar-logo">Bi Progressive</a>
          <ul className="navbar-links">
            <li><a href="#about">Tentang</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#gallery">Galeri</a></li>
            <li><a href="#location">Lokasi</a></li>
          </ul>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{padding: '10px 24px', fontSize: '0.9rem'}}>
            <WhatsAppIcon /> Reservasi
          </a>
        </div>
      </nav>

      <section className="hero">
        <div>
          <span className="hero-tag">Fine Dining · Bistro · Wine Bar</span>
          <h1>Bi Progressive Bistro</h1>
          <p className="hero-subtitle">
            Elevated dining experience in the heart of Samarinda. 
            Where progressive cuisine meets warm hospitality.
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn btn-primary">Lihat Menu</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon /> Hubungi Kami
            </a>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item"><h3>4.9</h3><p>Google Rating</p></div>
            <div className="stat-item"><h3>188</h3><p>Reviews</p></div>
            <div className="stat-item"><h3>60+</h3><p>Menu Items</p></div>
            <div className="stat-item"><h3>5</h3><p>Years Serving</p></div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80" alt="Bi Progressive Bistro" />
            </div>
            <div className="about-content">
              <h2>A Progressive Dining Experience</h2>
              <p>
                Bi Progressive Bistro memadukan kreativitas kuliner modern dengan 
                suasana bistro yang nyaman dan intim di Samarinda.
              </p>
              <p>
                Dengan Chef berpengalaman dan bahan-bahan berkualitas, kami 
                menyajikan hidangan yang tidak hanya lezat tetapi juga penuh 
                kreativitas dalam setiap piringnya.
              </p>
              <div className="about-features">
                <div className="about-feature"><div className="about-feature-icon">🍷</div><span>Wine Selection</span></div>
                <div className="about-feature"><div className="about-feature-icon">👨‍🍳</div><span>Expert Chef</span></div>
                <div className="about-feature"><div className="about-feature-icon">🌿</div><span>Fresh Ingredients</span></div>
                <div className="about-feature"><div className="about-feature-icon">⭐</div><span>4.9 Star Rating</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="menu" id="menu">
        <div className="container">
          <div className="menu-header">
            <h2>Menu Pilihan</h2>
            <p>Kreasi kuliner terbaik dari Chef kami</p>
          </div>
          <div className="menu-grid">
            {menuItems.map((item, index) => (
              <div className="menu-card" key={index}>
                <div className="menu-card-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="menu-card-content">
                  <span className="menu-card-category">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="menu-card-footer">
                    <span className="menu-card-price">{item.price}</span>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="menu-card-btn">Pesan</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="container">
          <div className="gallery-header">
            <h2>Galeri</h2>
            <p>Suasana hangat dan elegan di Bi Progressive</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((img, index) => (
              <div className="gallery-item" key={index}>
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="location" id="location">
        <div className="container">
          <div className="location-grid">
            <div className="location-info">
              <h2>Kunjungi Kami</h2>
              <p>Nikmati pengalaman dining yang tak terlupakan di Bi Progressive Bistro, Samarinda.</p>
              <div className="location-details">
                <div className="location-detail">
                  <div className="location-detail-icon"><MapPinIcon /></div>
                  <div className="location-detail-content">
                    <h4>Alamat</h4>
                    <p>Samarinda, Kalimantan Timur, Indonesia</p>
                  </div>
                </div>
                <div className="location-detail">
                  <div className="location-detail-icon"><PhoneIcon /></div>
                  <div className="location-detail-content">
                    <h4>Telepon / WhatsApp</h4>
                    <p>+62 821-5027-1737</p>
                  </div>
                </div>
                <div className="location-detail">
                  <div className="location-detail-icon"><ClockIcon /></div>
                  <div className="location-detail-content">
                    <h4>Jam Operasional</h4>
                    <p>Selasa - Minggu: 17.00 - 23.00 WIB</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="location-map" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px', background: 'linear-gradient(135deg, #1a1a2e, #16213e)', borderRadius: '8px' }}>
              <div style={{ textAlign: 'center', padding: '32px' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📍</div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', color: '#e8c547', marginBottom: '8px', fontStyle: 'italic' }}>Samarinda, Kalimantan Timur</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '20px', fontSize: '0.95rem' }}>Bi Progressive Bistro</p>
                <a 
                  href="https://www.google.com/maps/search/Bi+Progressive+Bistro+Samarinda" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ background: '#e8c547', color: '#0f0f1a', padding: '12px 24px', borderRadius: '3px', textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem' }}
                >
                  Buka di Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Reservasi Meja</h2>
          <p>Hubungi kami via WhatsApp untuk reservasi meja atau inquiries tentang menu dan acara khusus.</p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="cta-whatsapp">
            <WhatsAppIcon /> Chat WhatsApp
          </a>
          <p className="cta-phone">+62 821-5027-1737</p>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>Bi Progressive Bistro</h3>
              <p>Elevated dining in Samarinda. Kreativitas kuliner dengan hospitality terbaik.</p>
            </div>
            <div className="footer-links">
              <h4>Menu</h4>
              <ul>
                <li><a href="#menu">Appetizer</a></li>
                <li><a href="#menu">Main Course</a></li>
                <li><a href="#menu">Pasta</a></li>
                <li><a href="#menu">Dessert</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Info</h4>
              <ul>
                <li><a href="#about">Tentang</a></li>
                <li><a href="#gallery">Galeri</a></li>
                <li><a href="#location">Lokasi</a></li>
                <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer">Hubungi</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Bi Progressive Bistro Samarinda. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
