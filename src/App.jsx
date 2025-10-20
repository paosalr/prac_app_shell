import React, { useState, useEffect } from 'react';
import { Menu, X, Wifi, WifiOff, Trash2 } from 'lucide-react';
import './App.css';

const mockProducts = [
    { id: 1, name: 'Laptop Dell XPS 13', category: 'Computadoras', price: 17999, image: '' },
    { id: 2, name: 'Mouse Logitech', category: 'Accesorios', price: 629, image: '' },
    { id: 3, name: 'Teclado Mecánico RGB', category: 'Accesorios', price: 429, image: '' },
    { id: 4, name: 'Monitor LG 4K', category: 'Monitores', price: 4399, image: '' },
    { id: 5, name: 'Webcam Logitech C920', category: 'Accesorios', price: 899, image: '' },
    { id: 6, name: 'Auriculares Sony WH1000', category: 'Audio', price: 3499, image: '' },
    { id: 7, name: 'SSD Samsung 1TB', category: 'Almacenamiento', price: 1290, image: '' },
    { id: 8, name: 'Router WiFi 6', category: 'Redes', price: 3790, image: '' },
  ];

  function App() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [currentView, setCurrentView] = useState('home');
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [cart, setCart] = useState([]);
  
    useEffect(() => {
      window.addEventListener('online', () => setIsOnline(true));
      window.addEventListener('offline', () => setIsOnline(false));
      
      return () => {
        window.removeEventListener('online', () => setIsOnline(true));
        window.removeEventListener('offline', () => setIsOnline(false));
      };
    }, []);
  
    useEffect(() => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(err => {
          console.log('Service Worker registration failed:', err);
        });
      }
    }, []);
  
    const handleAddToCart = (product) => {
      const existingItem = cart.find(item => item.id === product.id);
      if (existingItem) {
        setCart(cart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        ));
      } else {
        setCart([...cart, { ...product, quantity: 1 }]);
      }
    };
  
    const handleRemoveFromCart = (productId) => {
      setCart(cart.filter(item => item.id !== productId));
    };
  
    const handleUpdateQuantity = (productId, quantity) => {
      if (quantity <= 0) {
        handleRemoveFromCart(productId);
      } else {
        setCart(cart.map(item =>
          item.id === productId ? { ...item, quantity } : item
        ));
      }
    };
  
    const getTotalPrice = () => {
      return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
    };
  
    const getTotalItems = () => {
      return cart.reduce((total, item) => total + item.quantity, 0);
    };
  
    const navigateTo = (view) => {
      setCurrentView(view);
      setMenuOpen(false);
    };
  
    return (
      <div className="app-container">
        {/* Header */}
        <header className="header">
          <div className="header-content">
            <div className="header-left">
              <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <h1 className="app-title">Tecno Express</h1>
            </div>
            <div className="header-right">
              <div className="status-indicator">
                {isOnline ? (
                  <span className="online"><Wifi size={18} /> En línea</span>
                ) : (
                  <span className="offline"><WifiOff size={18} /> Sin conexión</span>
                )}
              </div>
              {currentView !== 'cart' && (
                <button 
                  className="cart-badge"
                  onClick={() => navigateTo('cart')}
                >
                  🛒 {getTotalItems()}
                </button>
              )}
            </div>
          </div>
        </header>
  
        {/* Navigation Menu */}
        <nav className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          <button
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => navigateTo('home')}
          >
            Inicio
          </button>
          <button
            className={`nav-link ${currentView === 'products' ? 'active' : ''}`}
            onClick={() => navigateTo('products')}
          >
            Productos
          </button>
          <button
            className={`nav-link ${currentView === 'cart' ? 'active' : ''}`}
            onClick={() => navigateTo('cart')}
          >
            Carrito ({getTotalItems()})
          </button>
          <button
            className={`nav-link ${currentView === 'about' ? 'active' : ''}`}
            onClick={() => navigateTo('about')}
          >
            Acerca de
          </button>
        </nav>
  
        {/* Main Content */}
        <main className="main-content">
          {/* Home View */}
          {currentView === 'home' && (
            <div className="view-section">
              <h2>Bienvenido a Tecno Express</h2>
              <p>Tu tienda de electrónica en línea</p>
              <div className="promo-banner">
                <svg className="promo-image" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                  <rect width="800" height="400" fill="url(#bgGradient)" />
                  
                  <circle cx="700" cy="80" r="80" fill="rgba(255,255,255,0.1)" />
                  <circle cx="100" cy="350" r="100" fill="rgba(255,255,255,0.1)" />
                  
                  <rect x="280" y="100" width="240" height="180" rx="10" fill="#222" />
                  <rect x="290" y="110" width="220" height="160" fill="#0066ff" />
                  <rect x="310" y="270" width="180" height="20" fill="#222" />
                  <rect x="350" y="290" width="100" height="10" fill="#666" />
                  
                  <text x="400" y="350" fontSize="40" fontWeight="regular" fill="white" textAnchor="middle">
                    ¡DESCUENTO del 15% y 20%!
                  </text>
                  <text x="400" y="30" fontSize="28" fill="rgba(255,255,255,0.9)" textAnchor="middle">
                    En Tecnología
                  </text>
                  <text x="400" y="390" fontSize="8" fill="rgba(255,255,255,0.9)" textAnchor="middle">
                    **Aplican Restricciones
                  </text>
                </svg>
              </div>
              <p className="hint">
                {isOnline 
                  ? 'Estás conectado.'
                  : 'Sin conexión - Puedes ver tus productos guardados.'}
              </p>
            </div>
          )}
  
          {/* Products View */}
          {currentView === 'products' && (
            <div className="view-section">
              <h2>Catálogo de Productos</h2>
              <p className="section-subtitle">Selecciona los productos que deseas</p>
              <div className="products-grid">
                {mockProducts.map(product => (
                  <div key={product.id} className="product-card">
                    <div className="product-emoji">{product.image}</div>
                    <div className="product-category">{product.category}</div>
                    <h3>{product.name}</h3>
                    <p className="product-price">${product.price}</p>
                    <button 
                      className="btn-primary"
                      onClick={() => handleAddToCart(product)}
                    >
                      Agregar al carrito
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
  
          {/* Cart View */}
          {currentView === 'cart' && (
            <div className="view-section">
              <h2>Mi Carrito de Compras</h2>
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <p className="empty-state">Tu carrito está vacío</p>
                  <button 
                    className="btn-primary"
                    onClick={() => navigateTo('products')}
                  >
                    Ver productos
                  </button>
                </div>
              ) : (
                <div className="cart-container">
                  <div className="cart-items">
                    {cart.map(item => (
                      <div key={item.id} className="cart-item">
                        <div className="item-info">
                          <span className="item-emoji">{item.image}</span>
                          <div className="item-details">
                            <h4>{item.name}</h4>
                            <p className="item-price">${item.price}</p>
                          </div>
                        </div>
                        <div className="item-controls">
                          <button 
                            className="qty-btn"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <input 
                            type="number" 
                            value={item.quantity}
                            onChange={(e) => handleUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                            className="qty-input"
                          />
                          <button 
                            className="qty-btn"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleRemoveFromCart(item.id)}
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <p className="item-total">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="cart-summary">
                    <div className="summary-row">
                      <span>Subtotal:</span>
                      <span>${getTotalPrice()}</span>
                    </div>
                    <div className="summary-row">
                      <span>Envío:</span>
                      <span>Gratis</span>
                    </div>
                    <div className="summary-row total">
                      <span>Total:</span>
                      <span>${getTotalPrice()}</span>
                    </div>
                    <button className="btn-checkout">Proceder al Pago</button>
                  </div>
                </div>
              )}
            </div>
          )}
  
          {/* About View */}
          {currentView === 'about' && (
            <div className="view-section">
              <h2>Acerca de Tecno Express</h2>
              <div className="about-container">
                <div className="about-section">
                  <h3>Sobre Nosotros</h3>
                  <p>
                    Tecno Express es una tienda de electrónica en línea especializada en ofrecer 
                    los mejores productos tecnológicos con precios competitivos. Desde 2020, hemos 
                    sido la opción preferida de miles de clientes en toda Latinoamérica.
                  </p>
                  <p>
                    Nos compromete ofrecer productos de alta calidad, servicio al cliente excepcional 
                    y garantía en todos nuestros artículos. Tu satisfacción es nuestra prioridad.
                  </p>
                </div>
  
                <div className="about-section">
                  <h3>Contacto</h3>
                  <div className="contact-info">
                    <p><strong>Email:</strong> info@technoexpress.com</p>
                    <p><strong>Teléfono:</strong> +52 (555) 123-4567</p>
                    <p><strong>Dirección:</strong> Calle Tecnología 2025, CDMX, México</p>
                    <p><strong>Horario:</strong> Lun-Vie 9:00 AM - 6:00 PM</p>
                    <p><strong>Chat en vivo:</strong> Disponible 24/7</p>
                  </div>
                </div>
  
                <div className="about-section">
                  <h3>Redes Sociales</h3>
                  <div className="social-links">
                    <button className="social-btn">Facebook</button>
                    <button className="social-btn">Instagram</button>
                    <button className="social-btn">Twitter</button>
                    <button className="social-btn">YouTube</button>
                  </div>
                </div>
  
                <div className="about-section">
                  <h3>Nuestros Valores</h3>
                  <ul className="values-list">
                    <li>Calidad: Solo productos certificados y de marca</li>
                    <li>Confianza: Transacciones seguras y transparentes</li>
                    <li>Rapidez: Envíos en 24-48 horas</li>
                    <li>Soporte: Equipo disponible para ayudarte</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </main>
  
        {/* Footer */}
        <footer className="footer">
          <p>&copy; 2025 Tecno Express | Tienda de Electrónica</p>
          <p className="footer-small">Todos los derechos reservados</p>
        </footer>
      </div>
    );
  }
  
  export default App;