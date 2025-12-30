import React, { useState } from 'react';
import ProductList from './components/ProductList';
import './App.css'; // Vite varsayılan stilleri

function App() {
  // --- STATE TANIMLAMALARI ---
  
  // 1. Ürün listesinin görünür mü gizli mi olduğunu tutan state (Boolean)
  const [showProducts, setShowProducts] = useState(true);
  
  // 2. Input alanındaki kullanıcı adını tutan state (String)
  const [name, setName] = useState('');

  // --- EVENT HANDLERS (Olay Yönetimi) ---

  // Butona tıklandığında showProducts değerini tersine çevirir (true -> false, false -> true)
  const handleToggle = () => {
    setShowProducts(!showProducts);
  };

  // Input değiştiğinde state'i günceller (Controlled Input)
  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      {/* Başlık */}
      <h1>React Product Dashboard</h1>

      {/* Kontrol Alanı */}
      <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        
        {/* Controlled Input: Değeri React state'inden gelir */}
        <input
          type="text"
          placeholder="Adınızı yazın..."
          value={name}
          onChange={handleNameChange}
          style={{ padding: '10px', fontSize: '16px' }}
        />

        {/* Toggle Butonu */}
        <button onClick={handleToggle} style={{ padding: '10px', cursor: 'pointer' }}>
          {/* Buton metni state'e göre değişir */}
          {showProducts ? "Hide Products" : "Show Products"}
        </button>
      </div>

      {/* Selamlama Mesajı */}
      <p style={{ fontSize: '18px', color: '#555' }}>
        Hello, {name ? name : 'Misafir'}
      </p>

      {/* Conditional Rendering: showProducts true ise listeyi göster */}
      {showProducts && <ProductList />}

    </div>
  );
}

export default App;