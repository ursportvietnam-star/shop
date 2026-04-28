import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, Star, Settings, User, X, Phone, BarChart2, Heart, ChevronRight, Minus, Plus, Truck, Share2, MapPin, ChevronDown, ChevronUp, Copy, List, PenTool, Lock, Mail, CreditCard, Wallet, CheckCircle } from 'lucide-react';
import './index.css';

const products = [
  { id: 1, name: "UR Runner Pro Max", category: "Running Shoes", code: "B00F3F0GLU", price: 319, originalPrice: 399, discountPercent: 20, rating: 0.0, reviews: 0, inStock: false, stockText: "On backorder", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=500", images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=600"], colors: [{name:"Red/Black",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=80"},{name:"White/Blue",img:"https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=80"},{name:"Midnight",img:"https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=80"}], sizes: ["S","M","L","XL","XXL"], badges: [{text:"-20%",type:"discount"},{text:"New",type:"new"}], description: "Thiết kế dành cho các vận động viên chuyên nghiệp, UR Runner Pro Max mang đến trải nghiệm chạy bộ tối ưu với đế giày siêu đàn hồi và lớp đệm phản lực thế hệ mới.", shipping: "Miễn phí vận chuyển cho đơn hàng trên 500.000đ", brand: "UR Sport" },
  { id: 2, name: "UR DualShock Trainer", category: "Training Shoes", code: "3003235", price: 56, originalPrice: 65, discountPercent: 14, rating: 4.1, reviews: 11, inStock: true, stockText: "In stock", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=500", images: ["https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600"], colors: [{name:"Gray/White",img:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=80"},{name:"Black/Gold",img:"https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&q=80&w=80"}], sizes: ["S","M","L","XL"], badges: [{text:"-14%",type:"discount"},{text:"Most popular",type:"popular"}], description: "UR DualShock Trainer kết hợp hoàn hảo giữa phong cách đường phố và hiệu năng tập luyện. Đế ngoài bền bỉ chống mòn, phần thân giày ôm sát hỗ trợ tối đa.", shipping: "Giao hàng nhanh 1-2 ngày làm việc", brand: "UR Sport" },
  { id: 3, name: "UR Series 6 Smartwatch Pink", category: "Accessories", code: "W6456477_375B", price: 39.99, originalPrice: null, discountPercent: 0, rating: 4.3, reviews: 25, inStock: true, stockText: "In stock", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=500", images: ["https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600"], colors: [{name:"Pink",img:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=80"},{name:"White",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=80"}], sizes: ["One Size"], badges: [], description: "Đồng hồ thông minh UR Series 6 theo dõi toàn diện sức khỏe 24/7 với màn hình AMOLED sống động. Chống nước 5ATM, pin lên đến 14 ngày.", shipping: "Miễn phí vận chuyển toàn quốc", brand: "UR Sport" },
  { id: 4, name: "UR Stormy Black Tracker", category: "Electronics", code: "GLU0G4363563", price: 942, originalPrice: 1177, discountPercent: 20, rating: 0.0, reviews: 0, inStock: true, stockText: "In stock", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=500", images: ["https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=600"], colors: [{name:"Midnight Black",img:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=80"}], sizes: ["One Size"], badges: [{text:"-20%",type:"discount"}], description: "UR Stormy Black Tracker là thiết bị theo dõi thể thao cao cấp dành cho những vận động viên nghiêm túc. Cảm biến nhịp tim quang học tiên tiến.", shipping: "Giao hàng tiêu chuẩn 3-5 ngày làm việc", brand: "UR Sport" },
  { id: 5, name: "UR Series 6 Smartwatch Gray", category: "Accessories", code: "B6456477_7E3F", price: 36.99, originalPrice: null, discountPercent: 0, rating: 4.3, reviews: 25, inStock: true, stockText: "In stock", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=500", images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=600"], colors: [{name:"Gray/Silver",img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=80"},{name:"Black",img:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=80"}], sizes: ["One Size"], badges: [], description: "Phiên bản Gray/Silver của UR Series 6, phù hợp với phong cách trang trọng và thể thao.", shipping: "Miễn phí vận chuyển toàn quốc", brand: "UR Sport" },
  { id: 6, name: "UR Trefoil Hoodie Green", category: "Apparel", code: "A0007DQ1TL2", price: 85, originalPrice: null, discountPercent: 0, rating: 3.9, reviews: 8, inStock: true, stockText: "In stock", image: "https://images.unsplash.com/photo-1556821840-0a53f666bbfa?auto=format&fit=crop&q=80&w=500", images: ["https://images.unsplash.com/photo-1556821840-0a53f666bbfa?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1571945153237-4929e783af4a?auto=format&fit=crop&q=80&w=600"], colors: [{name:"Green/White",img:"https://images.unsplash.com/photo-1556821840-0a53f666bbfa?auto=format&fit=crop&q=80&w=80"},{name:"Gray/White",img:"https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&q=80&w=80"},{name:"Midnight Blue",img:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=80"}], sizes: ["S","M","L","XL","XXL"], badges: [{text:"Most popular",type:"popular"}], description: "UR Trefoil Hoodie mang đến sự kết hợp hoàn hảo giữa phong cách streetwear và tính năng thể thao. Chất liệu cotton French Terry cao cấp.", shipping: "Miễn phí vận chuyển cho đơn hàng trên 500.000đ", brand: "Adidas" },
  { id: 7, name: "UR Elite Basketball Jersey", category: "Apparel", code: "T123984X", price: 45, originalPrice: 60, discountPercent: 25, rating: 4.8, reviews: 142, inStock: true, stockText: "In stock", image: "https://images.unsplash.com/photo-1515523110800-9415d13b84a8?auto=format&fit=crop&q=80&w=500", images: ["https://images.unsplash.com/photo-1515523110800-9415d13b84a8?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1556821840-0a53f666bbfa?auto=format&fit=crop&q=80&w=600"], colors: [{name:"Blue/White",img:"https://images.unsplash.com/photo-1515523110800-9415d13b84a8?auto=format&fit=crop&q=80&w=80"},{name:"Red/Black",img:"https://images.unsplash.com/photo-1556821840-0a53f666bbfa?auto=format&fit=crop&q=80&w=80"}], sizes: ["S","M","L","XL","XXL"], badges: [{text:"-25%",type:"discount"},{text:"Hot",type:"popular"}], description: "UR Elite Basketball Jersey được làm từ vải DryFit thế hệ mới, thấm hút mồ hôi cực nhanh và khô thoáng trong điều kiện vận động cường độ cao.", shipping: "Giao hàng nhanh 1-2 ngày làm việc", brand: "UR Sport" },
  { id: 8, name: "UR Pro Yoga Mat", category: "Equipment", code: "YM19920", price: 29.99, originalPrice: null, discountPercent: 0, rating: 4.6, reviews: 89, inStock: true, stockText: "In stock", image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=500", images: ["https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=600","https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600"], colors: [{name:"Purple",img:"https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=80"},{name:"Black",img:"https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=80"}], sizes: ["Standard","XL"], badges: [{text:"New",type:"new"}], description: "UR Pro Yoga Mat với lớp cao su tự nhiên chống trượt tuyệt đối, bề mặt microfiber siêu mềm mại. Độ dày 6mm hấp thụ tốt.", shipping: "Miễn phí vận chuyển toàn quốc", brand: "UR Sport" },
];

const categories = [
  { name: "Áo khoác nam", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=80&h=80" },
  { name: "Áo nam", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=80&h=80" },
  { name: "Quần nam", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=80&h=80" },
  { name: "Đồ thể thao nam", image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=80&h=80" },
  { name: "Đồ mặc trong & Đồ lót nam", image: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?auto=format&fit=crop&q=80&w=80&h=80" },
  { name: "Đồ bộ nam", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=80&h=80" },
  { name: "Phụ kiện nam", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=80&h=80" },
  { name: "Áo giữ nhiệt nam", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=80&h=80" },
  { name: "Giày thể thao", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=80&h=80" },
  { name: "Phụ kiện thể thao", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=80&h=80" },
];

const mockBlogs = [
  { id: 1, title: "Cách chọn giày chạy bộ phù hợp", author: "Admin", date: "2024-03-20", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=500" },
  { id: 2, title: "Top 5 áo hoodie được yêu thích nhất", author: "Admin", date: "2024-03-18", image: "https://images.unsplash.com/photo-1556821840-0a53f666bbfa?auto=format&fit=crop&q=80&w=500" },
];

const mockUsers = [
  { id: 1, name: "Trần Bảo", email: "tranbao@example.com", joinDate: "2024-01-15", status: "Active" },
  { id: 2, name: "Nguyễn Lâm", email: "nguyenlam@example.com", joinDate: "2024-02-10", status: "Active" },
];

const mockOrders = [
  { id: "ORD-001", customer: "Trần Bảo", userEmail: 'user@google.com', total: 404, status: "Delivered", date: "2024-03-15", items: [], shipping: {} },
  { id: "ORD-002", customer: "Nguyễn Lâm", userEmail: 'lam@example.com', total: 120, status: "Shipped", date: "2024-03-19", items: [], shipping: {} },
  { id: "ORD-003", customer: "Google User", userEmail: 'user@google.com', total: 85, status: "Pending", date: "2024-03-20", items: [], shipping: {} },
];

function SidebarMenu({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      <div className={`sidebar-drawer ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-header-top">
            <div className="sidebar-logo-custom">
              <div className="sidebar-logo-ur">
                <span className="sidebar-logo-u">U</span><span className="sidebar-logo-r">R</span><sup className="sidebar-logo-reg">&reg;</sup>
              </div>
              <div className="sidebar-logo-sport">SPORT</div>
            </div>
            <button className="sidebar-close" onClick={onClose}><X size={24} /></button>
          </div>
          <div className="sidebar-auth">
            <div className="sidebar-auth-avatar"><User size={22} /></div>
            <div className="auth-text">
              <span className="auth-title">Đăng nhập | Đăng ký</span>
              <span className="auth-desc">Đăng nhập để nhận ưu đãi tốt hơn</span>
            </div>
          </div>
        </div>
        <div className="sidebar-content">
          <p className="sidebar-section-label">DANH MỤC SẢN PHẨM</p>
          <ul className="sidebar-category-list">
            {categories.map((cat, idx) => (
              <li key={idx}>
                <a href="#" className="sidebar-category-item" onClick={onClose}>
                  <div className="sidebar-cat-img-wrap"><img src={cat.image} alt={cat.name} /></div>
                  <span>{cat.name}</span>
                  <ChevronRight size={16} className="sidebar-cat-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function Header({ toggleSidebar, isDetailPage, user, onLoginClick, onLogout, cartCount, onCartToggle, onProfileClick }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <header className={`header-unitheme ${scrolled || isDetailPage ? 'glass' : 'header-transparent'}`}>
      <div className="header-container-wide">
        <div className="header-left">
          <button className="menu-hamburger" onClick={toggleSidebar} aria-label="Menu"><Menu size={28} /></button>
          <a href="#" className="logo-custom">
            <div className="logo-top-row">
              <div className="logo-ur"><span className="logo-u">U</span><span className="logo-r">R</span><sup className="logo-reg">&reg;</sup></div>
              <div className="logo-sport">SPORT</div>
            </div>
            <div className="logo-slogan">Phong Cách Thể Thao</div>
          </a>
        </div>
        <div className="header-middle">
          <div className="search-bar-inline">
            <input type="text" placeholder="Search products" />
            <button className="search-submit-inline" aria-label="Search"><Search size={20} /></button>
          </div>
        </div>
        <div className="header-right">
          <div className="contact-box"><Phone size={20} className="contact-icon" /><span className="contact-number">+1(917)722-7425</span></div>
          <div className="icon-group">
            <a href="#" className="util-icon"><BarChart2 size={24} /></a>
            <a href="#" className="util-icon"><Heart size={24} /></a>
            
            {user ? (
              <div className="user-profile-badge" onClick={onProfileClick}>
                <div className="user-avatar">{user.name.charAt(0)}</div>
                <div className="user-info-text">
                  <span className="user-name-small">{user.name}</span>
                  <span className="user-view-history">Xem lịch sử đơn</span>
                </div>
              </div>
            ) : (
              <button className="util-icon" onClick={onLoginClick}><User size={24} /></button>
            )}
            
            <button className="util-icon bag-icon" onClick={onCartToggle}>
              <ShoppingCart size={24} />
              <span className="bag-badge">{cartCount}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-fullscreen">
      <div className="hero-fullscreen-bg" style={{backgroundImage:'url("https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1920")'}}></div>
      <div className="hero-fullscreen-overlay"></div>
      <div className="container hero-fullscreen-content">
        <div className="hero-text-box">
          <p className="hero-subtitle">Premium equipment collection</p>
          <h1>Peak Performance<br/>Starts Here.</h1>
          <p className="hero-desc">Discover the ultimate gear that pushes your limits and unlocks new horizons in your athletic journey.</p>
          <button className="btn-browse-hero">Browse UR Collection</button>
        </div>
      </div>
    </section>
  );
}

function ProductDetail({ product, onBack, onViewDetail, user, onLoginClick, onAddToCart }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [deliveryOpen, setDeliveryOpen] = useState(true);
  const [codeCopied, setCodeCopied] = useState(false);

  const renderStars = (rating) => Array.from({length:5},(_,i) => (
    <Star key={i} size={15}
      fill={i < rating ? '#f59e0b' : 'transparent'}
      stroke={i < rating ? '#f59e0b' : '#ddd'} />
  ));

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

  const copyCode = () => {
    navigator.clipboard.writeText(product.code);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 1500);
  };

  return (
    <div className="uni-detail-page">
      <div className="uni-container">

        {/* Breadcrumb */}
        <nav className="uni-breadcrumb">
          <button className="uni-bc-btn" onClick={onBack}>Home</button>
          <span>/</span>
          <span className="uni-bc-link">{product.category}</span>
          <span>/</span>
          <span className="uni-bc-current">{product.name}</span>
        </nav>

        {/* ===== MAIN 2-COL: Gallery + Info ===== */}
        <div className="uni-main-grid">

          {/* LEFT: Gallery */}
          <div className="uni-gallery">
            <div className="uni-gallery-main">
              {product.badges.map((b,i) => (
                <span key={i} className={`uni-badge uni-badge-${b.type}`}>{b.text}</span>
              ))}
              <img src={product.images[selectedImage]} alt={product.name} />
            </div>
            <div className="uni-gallery-thumbs">
              {product.images.map((img, idx) => (
                <button key={idx}
                  className={`uni-thumb ${selectedImage===idx?'active':''}`}
                  onClick={()=>setSelectedImage(idx)}>
                  <img src={img} alt={`view ${idx+1}`} />
                </button>
              ))}
              {product.images.length > 4 && (
                <button className="uni-thumb uni-thumb-more">
                  <ChevronRight size={20} />
                </button>
              )}
            </div>
          </div>

          {/* RIGHT: Info Panel */}
          <div className="uni-info-panel">

            {/* Header */}
            <h1 className="uni-title">{product.name}</h1>

            {/* Rating + Code */}
            <div className="uni-meta">
              <div className="uni-stars">{renderStars(product.rating)}</div>
              <span className="uni-rating-val">{product.rating.toFixed(1)}</span>
              <a href="#reviews" className="uni-reviews-link">Reviews: {product.reviews}</a>
              {product.reviews > 0 && <a href="#reviews" className="uni-write-review">Write a review</a>}
              <span className="uni-meta-sep">|</span>
              <span className="uni-code-label">CODE:</span>
              <button className="uni-code-copy" onClick={copyCode} title="Copy code">
                <Copy size={12}/>
                <span>{product.code}</span>
              </button>
              {codeCopied && <span className="uni-copied">Copied!</span>}
            </div>

            {/* Price + Brand */}
            <div className="uni-price-row">
              <div className="uni-price-block">
                <span className="uni-current-price">${product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <>
                    <span className="uni-old-price">${product.originalPrice.toLocaleString()}</span>
                    <span className="uni-save-tag">Save {product.discountPercent}%</span>
                  </>
                )}
              </div>
              <div className="uni-brand-logo">
                <span className="uni-brand-name">{product.brand}</span>
              </div>
            </div>

            {/* Stock */}
            <div className={`uni-stock-row ${product.inStock ? 'in' : 'out'}`}>
              <span className="uni-stock-dot"></span>
              {product.inStock ? 'In stock' : 'Out of stock'}
            </div>

            {/* Shipping note */}
            <p className="uni-shipping-note">
              FREE shipping over $100! Orders within next 2 days will be shipped on Monday
            </p>

            <hr className="uni-divider" />

            {/* Color selector */}
            <div className="uni-option-group">
              <div className="uni-option-label">
                Color: <strong>{selectedColor.name}</strong>
              </div>
              <div className="uni-color-swatches">
                {product.colors.map(color => (
                  <button key={color.name}
                    className={`uni-color-swatch ${selectedColor.name===color.name?'active':''}`}
                    onClick={()=>setSelectedColor(color)}
                    title={color.name}>
                    <img src={color.img} alt={color.name} />
                    {selectedColor.name===color.name && <span className="uni-swatch-check">✓</span>}
                    <span className="uni-swatch-label">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="uni-option-group">
              <div className="uni-option-label">Size:</div>
              <div className="uni-size-options">
                {product.sizes.map(size => (
                  <button key={size}
                    className={`uni-size-btn ${selectedSize===size?'active':''}`}
                    onClick={()=>setSelectedSize(size)}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <hr className="uni-divider" />

            {/* Qty + Actions */}
            <div className="uni-actions-row">
              <div className="uni-qty">
                <button className="uni-qty-btn" onClick={()=>setQuantity(q=>Math.max(1,q-1))}><Minus size={15}/></button>
                <span className="uni-qty-val">{quantity}</span>
                <button className="uni-qty-btn" onClick={()=>setQuantity(q=>q+1)}><Plus size={15}/></button>
              </div>
              <button className="uni-btn-cart" onClick={() => onAddToCart(product, quantity, selectedSize, selectedColor.name)}>
                <ShoppingCart size={18}/> Add to cart
              </button>
              <button 
                className={`uni-btn-buy ${!user ? 'btn-order-locked' : ''}`}
                onClick={() => {
                  if (!user) {
                    onLoginClick();
                  } else {
                    onAddToCart(product, quantity, selectedSize, selectedColor.name, true);
                  }
                }}
              >
                Buy now with 1-click
              </button>
            </div>

            {/* Wish + Compare */}
            <div className="uni-secondary-actions">
              <button className="uni-sec-btn"><Heart size={15}/> Add to wish list</button>
              <button className="uni-sec-btn"><BarChart2 size={15}/> Compare</button>
              <button className="uni-sec-btn"><Share2 size={15}/> Share</button>
            </div>

            <hr className="uni-divider" />

            {/* Delivery section */}
            <div className="uni-delivery-section">
              <button className="uni-delivery-toggle" onClick={()=>setDeliveryOpen(o=>!o)}>
                <Truck size={18}/> Delivery
                {deliveryOpen ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
              </button>
              {deliveryOpen && (
                <div className="uni-delivery-options">
                  <div className="uni-delivery-item">
                    <div className="uni-delivery-icon dhl">DHL</div>
                    <div className="uni-delivery-info">
                      <strong>DHL express – Fast</strong>
                      <span>1 day, Door-to-Door, Courier Delivered</span>
                    </div>
                    <span className="uni-delivery-price">from 26$</span>
                  </div>
                  <div className="uni-delivery-item">
                    <div className="uni-delivery-icon fedex">FedEx</div>
                    <div className="uni-delivery-info">
                      <strong>FedEx express – International shipments</strong>
                      <span>2-3 days, Tracking available</span>
                    </div>
                    <span className="uni-delivery-price">from 14$</span>
                  </div>
                  <div className="uni-delivery-item">
                    <div className="uni-delivery-icon pickup"><MapPin size={18}/></div>
                    <div className="uni-delivery-info">
                      <strong>Pickup at your own expense</strong>
                      <span>Tomorrow from 09:00 to 20:00, <a href="#">Store location</a></span>
                    </div>
                    <span className="uni-delivery-price free">Free</span>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* ===== FEATURES TABLE ===== */}
        <div className="uni-features-section">
          <h2 className="uni-features-title">Features</h2>
          <div className="uni-features-grid">
            <div className="uni-feature-row">
              <span className="uni-feature-label">Color</span>
              <div className="uni-feature-dots"></div>
              <div className="uni-feature-value-with-swatch">
                <span className="uni-feature-color-dot" style={{background: selectedColor.name.includes('Black')?'#222':selectedColor.name.includes('Green')?'#2e7d32':selectedColor.name.includes('Pink')?'#e91e8c':selectedColor.name.includes('Gray')?'#888':'var(--color-primary)'}}></span>
                {selectedColor.name}
              </div>
            </div>
            <div className="uni-feature-row">
              <span className="uni-feature-label">Size</span>
              <div className="uni-feature-dots"></div>
              <span className="uni-feature-value accent">{selectedSize}</span>
            </div>
            <div className="uni-feature-row">
              <span className="uni-feature-label">Brand</span>
              <div className="uni-feature-dots"></div>
              <div className="uni-feature-value-brand">
                <span className="uni-brand-box">{product.brand}</span>
              </div>
            </div>
            <div className="uni-feature-row">
              <span className="uni-feature-label">Category</span>
              <div className="uni-feature-dots"></div>
              <span className="uni-feature-value">{product.category}</span>
            </div>
            <div className="uni-feature-row">
              <span className="uni-feature-label">Material</span>
              <div className="uni-feature-dots"></div>
              <span className="uni-feature-value">Premium Cotton Blend</span>
            </div>
            <div className="uni-feature-row">
              <span className="uni-feature-label">Origin</span>
              <div className="uni-feature-dots"></div>
              <span className="uni-feature-value">Việt Nam</span>
            </div>
          </div>
          <div className="uni-description-block">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
        </div>

        {/* ===== RELATED PRODUCTS ===== */}
        <div className="uni-related-section">
          <h2 className="uni-related-title">You may also like</h2>
          <div className="uni-related-grid">
            {relatedProducts.map(p => (
              <div key={p.id} className="uni-related-card" onClick={()=>onViewDetail&&onViewDetail(p)}>
                <div className="uni-related-img">
                  <img src={p.image} alt={p.name}/>
                  {p.badges.find(b=>b.type==='popular') && <span className="uni-rel-badge popular">Popular</span>}
                  {p.discountPercent > 0 && <span className="uni-rel-badge discount">-{p.discountPercent}%</span>}
                </div>
                <div className="uni-related-info">
                  <p className="uni-related-name">{p.name}</p>
                  <div className="uni-related-stars">
                    {Array.from({length:5},(_,i)=>(
                      <Star key={i} size={12} fill={i<Math.round(p.rating)?'#f59e0b':'transparent'} stroke={i<Math.round(p.rating)?'#f59e0b':'#ddd'}/>
                    ))}
                    <span>({p.reviews})</span>
                  </div>
                  <div className="uni-related-price">
                    <span className="uni-rel-price">${p.price}</span>
                    {p.originalPrice && <span className="uni-rel-old">${p.originalPrice}</span>}
                  </div>
                  <button className="uni-rel-btn" onClick={e=>{e.stopPropagation();onViewDetail&&onViewDetail(p);}}>
                    <ShoppingCart size={14}/> Add to cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function ProductCard({ product, onViewDetail, onAddToCart }) {
  return (
    <div className="product-card-new group" style={{cursor:onViewDetail?'pointer':'default'}}>
      <div className="product-image-area" onClick={()=>onViewDetail&&onViewDetail(product)}>
        {product.badges.length > 0 && (
          <div className="badges-container">
            {product.badges.map((badge,idx) => <span key={idx} className={`badge-item ${badge.type}`}>{badge.text}</span>)}
          </div>
        )}
        <img src={product.image} alt={product.name} className="product-img" />
        <div className="card-hover-actions">
          <button className="hover-action-btn" onClick={e=>e.stopPropagation()}><Heart size={16}/></button>
          <button className="hover-action-btn" onClick={e=>e.stopPropagation()}><BarChart2 size={16}/></button>
        </div>
      </div>
      <div className="product-content-area">
        <h3 className="prod-name" onClick={()=>onViewDetail&&onViewDetail(product)}>{product.name}</h3>
        <div className="prod-code">CODE: <span className="code-val">{product.code}</span></div>
        <div className="prod-rating-row">
          <Star size={14} fill={product.rating>0?"var(--color-primary)":"transparent"} stroke={product.rating>0?"var(--color-primary)":"#ccc"}/>
          <span className="rating-val">{product.rating.toFixed(1)}</span>
          <span className="reviews-val">(Reviews: {product.reviews})</span>
        </div>
        <div className={`prod-stock ${product.inStock?'in-stock':'out-stock'}`}>{product.stockText}</div>
        <div className="prod-bottom-row">
          <div className="price-block">
            <span className="current-price">${product.price}</span>
            {product.originalPrice && (
              <div className="old-price-row">
                <span className="old-price">${product.originalPrice}</span>
                {product.discountPercent > 0 && <span className="discount-tag">-{product.discountPercent}%</span>}
              </div>
            )}
          </div>
          <button className="add-to-cart-sq" onClick={e=>{
            e.stopPropagation();
            onAddToCart(product, 1, product.sizes[0], product.colors[0].name);
          }}>
            <ShoppingCart size={18}/>
            <div className="gear-icon"><Settings size={10}/></div>
          </button>
        </div>
        {onViewDetail && (
          <button className="btn-view-detail" onClick={()=>onViewDetail(product)}>
            Xem chi tiết <ChevronRight size={14}/>
          </button>
        )}
      </div>
    </div>
  );
}

function ProductList({ onViewDetail, onAddToCart }) {
  const [activeTab, setActiveTab] = useState('Most Popular');
  const tabs = ['Most Popular','Bestsellers','On Sale'];
  return (
    <section className="products-section">
      <div className="container" style={{maxWidth:'1440px'}}>
        <div className="section-title-wrapper">
          <h2 className="section-title">Possibly you may be <span>interested</span></h2>
          <div className="title-divider"></div>
        </div>
        <div className="product-tabs">
          {tabs.map(tab => <button key={tab} className={`tab-btn ${activeTab===tab?'active':''}`} onClick={()=>setActiveTab(tab)}>{tab}</button>)}
        </div>
        <div className="products-grid-new">
          {products.map(product => <ProductCard key={product.id} product={product} onViewDetail={onViewDetail} onAddToCart={onAddToCart}/>)}
        </div>
        <div className="show-more-wrapper"><button className="btn-show-more">Show more</button></div>
      </div>
    </section>
  );
}

function Footer({ onAdminToggle }) {
  return (
    <footer className="footer" style={{marginTop:'4rem'}}>
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <div className="footer-logo" onClick={onAdminToggle} style={{cursor:'pointer'}}>UR<span>SPORT</span></div>
            <p className="footer-desc">Trang phục thể thao cao cấp cho vận động viên khao khát đỉnh cao.</p>
            <div className="social-links">
              <a href="#" className="social-icon">FB</a>
              <a href="#" className="social-icon">IG</a>
              <a href="#" className="social-icon">TW</a>
            </div>
          </div>
          <div className="footer-col"><h3>Mua Sắm</h3><ul className="footer-links"><li><a href="#">Thời Trang Nam</a></li><li><a href="#">Thời Trang Nữ</a></li><li><a href="#">Giày Thể Thao</a></li><li><a href="#">Phụ Kiện</a></li></ul></div>
          <div className="footer-col"><h3>Hỗ Trợ</h3><ul className="footer-links"><li><a href="#">Liên Hệ</a></li><li><a href="#">Chính Sách Đổi Trả</a></li><li><a href="#">Kiểm Tra Đơn Hàng</a></li></ul></div>
          <div className="footer-col"><h3>Công Ty</h3><ul className="footer-links"><li><a href="#">Về Chúng Tôi</a></li><li><a href="#">Bảo Mật</a></li><li><a href="#">Điều Khoản</a></li></ul></div>
        </div>
        <div className="footer-bottom"><p>&copy; {new Date().getFullYear()} UR SPORT. All Rights Reserved.</p></div>
      </div>
    </footer>
  );
}

function AdminPanel({ onClose, orders = [], setOrders }) {
  const [activeView, setActiveView] = useState('dashboard');
  const [showAddForm, setShowAddForm] = useState(false);

  const renderDashboard = () => (
    <div className="admin-dashboard-view">
      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="stat-icon-wrap" style={{backgroundColor:'#eff6ff', color:'#1d4ed8'}}><ShoppingCart size={24}/></div>
          <div className="stat-info"><h4>Tổng đơn hàng</h4><p>{orders.length}</p></div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-icon-wrap" style={{backgroundColor:'#f0fdf4', color:'#15803d'}}><BarChart2 size={24}/></div>
          <div className="stat-info"><h4>Doanh thu</h4><p>${orders.reduce((a,b)=>a+b.total,0).toFixed(2)}</p></div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-icon-wrap" style={{backgroundColor:'#fff7ed', color:'#c2410c'}}><User size={24}/></div>
          <div className="stat-info"><h4>Người dùng</h4><p>{mockUsers.length}</p></div>
        </div>
        <div className="admin-stat-card">
          <div className="stat-icon-wrap" style={{backgroundColor:'#faf5ff', color:'#7e22ce'}}><Star size={24}/></div>
          <div className="stat-info"><h4>Sản phẩm</h4><p>{products.length}</p></div>
        </div>
      </div>

      <h3 className="section-title" style={{textAlign:'left', marginBottom:'1.5rem'}}>Đơn hàng gần đây</h3>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr><th>Mã đơn</th><th>Khách hàng</th><th>Ngày</th><th>Tổng</th><th>Trạng thái</th></tr>
          </thead>
          <tbody>
            {[...orders].reverse().map(order => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>${order.total.toFixed(2)}</td>
                <td><span className={`status-badge status-${order.status.toLowerCase()}`}>{order.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="admin-products-view">
      <div className="admin-header">
        <h3 className="section-title" style={{textAlign:'left', margin:0}}>Quản lý sản phẩm</h3>
        <button className="admin-btn-add" onClick={() => setShowAddForm(true)}><Plus size={20}/> Đăng sản phẩm mới</button>
      </div>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr><th>Hình ảnh</th><th>Tên sản phẩm</th><th>Mã</th><th>Giá</th><th>Kho</th><th>Thao tác</th></tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td><img src={p.image} alt={p.name} style={{width:'40px',height:'40px',borderRadius:'4px',objectFit:'cover'}}/></td>
                <td><strong>{p.name}</strong></td>
                <td>{p.code}</td>
                <td>${p.price}</td>
                <td>{p.inStock ? 'Còn hàng' : 'Hết hàng'}</td>
                <td>
                  <button style={{color:'#1d4ed8', marginRight:'1rem'}}>Sửa</button>
                  <button style={{color:'#ef4444'}}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderBlogs = () => (
    <div className="admin-blogs-view">
      <div className="admin-header">
        <h3 className="section-title" style={{textAlign:'left', margin:0}}>Quản lý bài viết</h3>
        <button className="admin-btn-add"><Plus size={20}/> Viết bài mới</button>
      </div>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr><th>Hình ảnh</th><th>Tiêu đề</th><th>Tác giả</th><th>Ngày đăng</th><th>Thao tác</th></tr>
          </thead>
          <tbody>
            {mockBlogs.map(b => (
              <tr key={b.id}>
                <td><img src={b.image} alt={b.title} style={{width:'60px',height:'40px',borderRadius:'4px',objectFit:'cover'}}/></td>
                <td><strong>{b.title}</strong></td>
                <td>{b.author}</td>
                <td>{b.date}</td>
                <td>
                  <button style={{color:'#1d4ed8', marginRight:'1rem'}}>Sửa</button>
                  <button style={{color:'#ef4444'}}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="admin-users-view">
      <div className="admin-header">
        <h3 className="section-title" style={{textAlign:'left', margin:0}}>Quản lý tài khoản</h3>
      </div>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr><th>Tên người dùng</th><th>Email</th><th>Ngày tham gia</th><th>Trạng thái</th><th>Thao tác</th></tr>
          </thead>
          <tbody>
            {mockUsers.map(u => (
              <tr key={u.id}>
                <td><strong>{u.name}</strong></td>
                <td>{u.email}</td>
                <td>{u.joinDate}</td>
                <td><span className="status-badge status-delivered">{u.status}</span></td>
                <td>
                  <button style={{color:'#ef4444'}}>Khóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);

  const handleUpdateStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? {...o, status: newStatus} : o));
  };

  const renderOrders = () => (
    <div className="admin-orders-view">
      <div className="admin-header">
        <h3 className="section-title" style={{textAlign:'left', margin:0}}>Quản lý đơn hàng</h3>
      </div>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr><th>Mã đơn</th><th>Khách hàng</th><th>Sản phẩm</th><th>Tổng tiền</th><th>Trạng thái</th><th>Thao tác</th></tr>
          </thead>
          <tbody>
            {[...orders].reverse().map(order => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>
                  <div><strong>{order.customer}</strong></div>
                  <div style={{fontSize:'0.8rem', color:'#64748b'}}>{order.userEmail}</div>
                </td>
                <td>{order.items?.length || 0} món</td>
                <td><strong>${order.total.toFixed(2)}</strong></td>
                <td><span className={`status-badge status-${order.status.toLowerCase()}`}>{order.status}</span></td>
                <td>
                  <div style={{display:'flex', gap:'0.5rem'}}>
                    <button className="btn-view-detail-sq" onClick={() => setSelectedOrderDetails(order)} title="Xem chi tiết"><Search size={16}/></button>
                    <button 
                      className="btn-success-sq" 
                      onClick={() => handleUpdateStatus(order.id, 'Delivered')}
                      style={{backgroundColor:'#22c55e', color:'white', border:'none', borderRadius:'6px', padding:'0.4rem'}}
                      title="Giao thành công"
                    >
                      <CheckCircle size={16}/>
                    </button>
                    <select 
                      style={{padding:'0.4rem', borderRadius:'6px', border:'1px solid #ddd', fontSize:'0.8rem'}}
                      value={order.status}
                      onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrderDetails && (
        <div className="admin-form-overlay" style={{zIndex:6000}}>
          <div className="admin-form-card" style={{maxWidth:'600px'}}>
            <button className="sidebar-close" onClick={() => setSelectedOrderDetails(null)}><X size={24}/></button>
            <h3 className="checkout-title"><Truck size={24}/> Chi tiết đơn hàng {selectedOrderDetails.id}</h3>
            
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2rem', marginBottom:'2rem'}}>
              <div>
                <h4 style={{borderBottom:'1px solid #eee', paddingBottom:'0.5rem'}}>Người nhận</h4>
                <p><strong>{selectedOrderDetails.customer}</strong></p>
                <p>{selectedOrderDetails.shipping?.phone}</p>
                <p>{selectedOrderDetails.shipping?.address}</p>
              </div>
              <div>
                <h4 style={{borderBottom:'1px solid #eee', paddingBottom:'0.5rem'}}>Thông tin đơn</h4>
                <p>Ngày: {selectedOrderDetails.date}</p>
                <p>Trạng thái: <span className={`status-badge status-${selectedOrderDetails.status.toLowerCase()}`}>{selectedOrderDetails.status}</span></p>
                <p>Tài khoản: {selectedOrderDetails.userEmail}</p>
              </div>
            </div>

            <h4 style={{borderBottom:'1px solid #eee', paddingBottom:'0.5rem'}}>Sản phẩm</h4>
            <div style={{display:'flex', flexDirection:'column', gap:'1.5rem', marginBottom:'2rem'}}>
              {selectedOrderDetails.items?.map((item, i) => (
                <div key={i} style={{display:'flex', gap:'1rem', alignItems:'center'}}>
                  <img src={item.image} alt={item.name} style={{width:'60px', height:'60px', borderRadius:'8px', objectFit:'cover'}} />
                  <div style={{flex:1}}>
                    <div style={{display:'flex', justifyContent:'space-between'}}>
                      <span style={{fontWeight:600}}>{item.quantity}x {item.name}</span>
                      <span style={{fontWeight:600}}>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <div style={{fontSize:'0.85rem', color:'#64748b'}}>
                      Size: <span style={{color:'#1e293b', fontWeight:600}}>{item.size}</span> | 
                      Màu: <span style={{color:'#1e293b', fontWeight:600}}>{item.color}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{display:'flex', justifyContent:'space-between', fontSize:'1.2rem', fontWeight:800, borderTop:'2px solid #eee', paddingTop:'1rem'}}>
              <span>Tổng cộng:</span>
              <span style={{color:'var(--color-primary)'}}>${selectedOrderDetails.total.toFixed(2)}</span>
            </div>
            
            <button className="btn-primary" style={{marginTop:'2rem', width:'100%'}} onClick={() => setSelectedOrderDetails(null)}>Đóng</button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div>
          <div className="admin-logo">UR<span>ADMIN</span></div>
          <nav className="admin-nav">
            <div className={`admin-nav-item ${activeView==='dashboard'?'active':''}`} onClick={()=>setActiveView('dashboard')}><BarChart2 size={20}/> Dashboard</div>
            <div className={`admin-nav-item ${activeView==='products'?'active':''}`} onClick={()=>setActiveView('products')}><ShoppingCart size={20}/> Sản phẩm</div>
            <div className={`admin-nav-item ${activeView==='blogs'?'active':''}`} onClick={()=>setActiveView('blogs')}><PenTool size={20}/> Bài viết</div>
            <div className={`admin-nav-item ${activeView==='users'?'active':''}`} onClick={()=>setActiveView('users')}><User size={20}/> Người dùng</div>
            <div className={`admin-nav-item ${activeView==='orders'?'active':''}`} onClick={()=>setActiveView('orders')}><List size={20}/> Đơn hàng</div>
          </nav>
        </div>
        <div className="admin-nav-item" onClick={onClose} style={{marginTop:'auto', color:'#ef4444'}}><X size={20}/> Thoát Admin</div>
      </aside>

      <main className="admin-main">
        {activeView === 'dashboard' && renderDashboard()}
        {activeView === 'products' && renderProducts()}
        {activeView === 'blogs' && renderBlogs()}
        {activeView === 'users' && renderUsers()}
        {activeView === 'orders' && renderOrders()}

        {showAddForm && (
          <div className="admin-form-overlay">
            <div className="admin-form-card">
              <h3 style={{marginBottom:'1.5rem'}}>Thêm sản phẩm mới</h3>
              <div className="admin-form-group">
                <label>Tên sản phẩm</label>
                <input type="text" className="admin-form-input" placeholder="Ví dụ: Giày chạy bộ Pro" />
              </div>
              <div className="admin-form-group">
                <label>Giá ($)</label>
                <input type="number" className="admin-form-input" placeholder="0.00" />
              </div>
              <div className="admin-form-group">
                <label>Mã sản phẩm (CODE)</label>
                <input type="text" className="admin-form-input" placeholder="ABC-123" />
              </div>
              <div className="admin-form-group">
                <label>Link hình ảnh</label>
                <input type="text" className="admin-form-input" placeholder="https://..." />
              </div>
              <div className="admin-form-actions">
                <button className="admin-btn-save" onClick={() => setShowAddForm(false)}>Lưu sản phẩm</button>
                <button className="admin-btn-cancel" onClick={() => setShowAddForm(false)}>Hủy</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'admin@ursport.vn' && password === 'admin123') {
      onLogin();
    } else {
      setError('Email hoặc mật khẩu không chính xác!');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-card">
        <div className="login-header">
          <h2>Admin Login</h2>
          <p>Truy cập vào hệ thống quản trị UR Sport</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="login-input-group">
            <label>Email Address</label>
            <div className="login-input-wrapper">
              <Mail size={18} className="login-icon" />
              <input 
                type="email" 
                className="login-input" 
                placeholder="admin@ursport.vn"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="login-input-group">
            <label>Password</label>
            <div className="login-input-wrapper">
              <Lock size={18} className="login-icon" />
              <input 
                type="password" 
                className="login-input" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          {error && <p style={{color:'#ff4757', fontSize:'0.85rem', marginBottom:'1rem', textAlign:'center'}}>{error}</p>}
          <button type="submit" className="btn-login-submit">Đăng Nhập</button>
        </form>
        <div className="login-footer">
          <p>Quên mật khẩu? <a href="#">Liên hệ kỹ thuật</a></p>
        </div>
      </div>
    </div>
  );
}

function AuthModal({ onClose, onLogin }) {
  const [activeTab, setActiveTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailLogin = (e) => {
    e.preventDefault();
    onLogin({ name: email.split('@')[0], email: email });
    onClose();
  };

  const handleGoogleLogin = () => {
    onLogin({ name: "Google User", email: "user@google.com" });
    onClose();
  };

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal-card" onClick={e => e.stopPropagation()}>
        <button className="sidebar-close" onClick={onClose} style={{position:'absolute', top:'1.5rem', right:'1.5rem'}}><X size={24} /></button>
        
        <div className="auth-tabs">
          <button className={`auth-tab ${activeTab==='login'?'active':''}`} onClick={()=>setActiveTab('login')}>Đăng nhập</button>
          <button className={`auth-tab ${activeTab==='signup'?'active':''}`} onClick={()=>setActiveTab('signup')}>Đăng ký</button>
        </div>

        <div className="social-login-group">
          <button className="btn-social-login google" onClick={handleGoogleLogin}>
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/smartlock/google.svg" alt="Google" />
            Đăng nhập với Google
          </button>
          <button className="btn-social-login">
            Facebook
          </button>
        </div>

        <div className="auth-divider">hoặc bằng Email</div>

        <form onSubmit={handleEmailLogin}>
          <div className="login-input-group">
            <label>Email của bạn</label>
            <div className="login-input-wrapper">
              <Mail size={18} className="login-icon" />
              <input 
                type="email" 
                className="login-input" 
                style={{color:'#333', background:'#f9fafb', borderColor:'#e5e7eb'}}
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="login-input-group">
            <label>Mật khẩu</label>
            <div className="login-input-wrapper">
              <Lock size={18} className="login-icon" />
              <input 
                type="password" 
                className="login-input" 
                style={{color:'#333', background:'#f9fafb', borderColor:'#e5e7eb'}}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn-auth-submit">
            {activeTab === 'login' ? 'Đăng nhập ngay' : 'Tạo tài khoản'}
          </button>
        </form>
      </div>
    </div>
  );
}

function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onRemove, onCheckout }) {
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  return (
    <>
      {isOpen && <div className="sidebar-overlay" style={{zIndex:3999}} onClick={onClose}></div>}
      <div className={`sidebar-drawer ${isOpen ? 'open' : ''}`} style={{zIndex:4000, width:'400px'}}>
        <div className="sidebar-header">
          <div className="sidebar-header-top">
            <h3 style={{margin:0, display:'flex', alignItems:'center', gap:'0.5rem'}}>
              <ShoppingCart size={24} /> Giỏ hàng ({cart.length})
            </h3>
            <button className="sidebar-close" onClick={onClose}><X size={24} /></button>
          </div>
        </div>
        <div className="sidebar-content" style={{display:'flex', flexDirection:'column', height:'calc(100% - 80px)'}}>
          <div style={{flex:1, overflowY:'auto', padding:'1rem 0'}}>
            {cart.length === 0 ? (
              <div style={{textAlign:'center', marginTop:'5rem', color:'#9ca3af'}}>
                <ShoppingCart size={64} style={{opacity:0.2, marginBottom:'1rem'}} />
                <p>Giỏ hàng của bạn đang trống</p>
              </div>
            ) : (
              <div style={{display:'flex', flexDirection:'column', gap:'1.5rem'}}>
                {cart.map((item, idx) => (
                  <div key={`${item.id}-${item.size}-${item.color}`} style={{display:'flex', gap:'1rem', padding:'0 1.5rem'}}>
                    <img src={item.image} alt={item.name} style={{width:'80px', height:'80px', borderRadius:'8px', objectFit:'cover'}} />
                    <div style={{flex:1}}>
                      <div style={{display:'flex', justifyContent:'space-between', marginBottom:'0.25rem'}}>
                        <h4 style={{fontSize:'0.9rem', margin:0}}>{item.name}</h4>
                        <button onClick={() => onRemove(idx)} style={{color:'#9ca3af'}}><X size={16}/></button>
                      </div>
                      <p style={{fontSize:'0.75rem', color:'#9ca3af', marginBottom:'0.5rem'}}>Size: {item.size} | Màu: {item.color}</p>
                      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                        <div className="uni-qty" style={{padding:'0.2rem'}}>
                          <button className="uni-qty-btn" onClick={()=>onUpdateQty(idx, -1)}><Minus size={12}/></button>
                          <span className="uni-qty-val" style={{fontSize:'0.8rem', minWidth:'20px'}}>{item.quantity}</span>
                          <button className="uni-qty-btn" onClick={()=>onUpdateQty(idx, 1)}><Plus size={12}/></button>
                        </div>
                        <span style={{fontWeight:700, fontSize:'0.9rem'}}>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {cart.length > 0 && (
            <div style={{padding:'1.5rem', borderTop:'1px solid #f3f4f6', backgroundColor:'white'}}>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom:'1rem'}}>
                <span style={{fontWeight:600}}>Tổng tiền:</span>
                <span style={{fontWeight:800, fontSize:'1.25rem', color:'var(--color-primary)'}}>${total.toFixed(2)}</span>
              </div>
              <button className="btn-primary" style={{width:'100%', borderRadius:'12px'}} onClick={onCheckout}>Thanh toán ngay</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Checkout({ cart, onPlaceOrder, onBack }) {
  const [shippingInfo, setShippingInfo] = useState({ name: '', phone: '', address: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = 5.00;
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder(shippingInfo, total);
  };

  return (
    <div className="checkout-container">
      <div className="checkout-main">
        <button onClick={onBack} style={{marginBottom:'1rem', display:'flex', alignItems:'center', gap:'0.5rem', fontWeight:600}}>
          <ChevronRight size={18} style={{transform:'rotate(180deg)'}}/> Quay lại giỏ hàng
        </button>
        
        <form onSubmit={handleSubmit}>
          <section className="checkout-section" style={{marginBottom:'2rem'}}>
            <h3 className="checkout-title"><Truck size={24}/> Thông tin giao hàng</h3>
            <div className="admin-form-group">
              <label>Họ và tên</label>
              <input 
                type="text" className="admin-form-input" placeholder="Nguyễn Văn A" 
                required value={shippingInfo.name} onChange={e=>setShippingInfo({...shippingInfo, name:e.target.value})}
              />
            </div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem'}}>
              <div className="admin-form-group">
                <label>Số điện thoại</label>
                <input 
                  type="tel" className="admin-form-input" placeholder="0901234567" 
                  required value={shippingInfo.phone} onChange={e=>setShippingInfo({...shippingInfo, phone:e.target.value})}
                />
              </div>
              <div className="admin-form-group">
                <label>Email (Tùy chọn)</label>
                <input type="email" className="admin-form-input" placeholder="email@example.com" />
              </div>
            </div>
            <div className="admin-form-group">
              <label>Địa chỉ nhận hàng</label>
              <input 
                type="text" className="admin-form-input" placeholder="Số nhà, tên đường, phường/xã..." 
                required value={shippingInfo.address} onChange={e=>setShippingInfo({...shippingInfo, address:e.target.value})}
              />
            </div>
          </section>

          <section className="checkout-section">
            <h3 className="checkout-title"><CreditCard size={24}/> Phương thức thanh toán</h3>
            <div className="payment-grid">
              <div className={`payment-card ${paymentMethod==='cod'?'active':''}`} onClick={()=>setPaymentMethod('cod')}>
                <input type="radio" checked={paymentMethod==='cod'} readOnly />
                <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
                  <Truck size={24} style={{color:'#64748b'}}/>
                  <div>
                    <h4 style={{margin:0}}>Thanh toán khi nhận hàng (COD)</h4>
                    <p style={{margin:0, fontSize:'0.8rem', color:'#64748b'}}>Thanh toán tiền mặt khi giao hàng tận nơi.</p>
                  </div>
                </div>
              </div>

              <div className={`payment-card ${paymentMethod==='zalopay'?'active':''}`} onClick={()=>setPaymentMethod('zalopay')}>
                <input type="radio" checked={paymentMethod==='zalopay'} readOnly />
                <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
                  <Wallet size={24} style={{color:'#0068ff'}}/>
                  <div>
                    <h4 style={{margin:0}}>Ví ZaloPay</h4>
                    <p style={{margin:0, fontSize:'0.8rem', color:'#64748b'}}>Thanh toán nhanh qua ứng dụng ZaloPay.</p>
                  </div>
                </div>
              </div>
              {paymentMethod === 'zalopay' && (
                <div className="qr-placeholder">
                  <div style={{width:'120px',height:'120px',backgroundColor:'#0068ff',borderRadius:'8px',display:'flex',alignItems:'center',justifyContent:'center',color:'white',fontWeight:800}}>ZaloPay QR</div>
                  <p style={{fontSize:'0.8rem',fontWeight:600}}>Quét mã để thanh toán</p>
                </div>
              )}

              <div className={`payment-card ${paymentMethod==='bank'?'active':''}`} onClick={()=>setPaymentMethod('bank')}>
                <input type="radio" checked={paymentMethod==='bank'} readOnly />
                <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
                  <BarChart2 size={24} style={{color:'#15803d'}}/>
                  <div>
                    <h4 style={{margin:0}}>Chuyển khoản ngân hàng</h4>
                    <p style={{margin:0, fontSize:'0.8rem', color:'#64748b'}}>Chuyển khoản trực tiếp vào tài khoản shop.</p>
                  </div>
                </div>
              </div>
              {paymentMethod === 'bank' && (
                <div className="bank-info-box">
                  <p><strong>Ngân hàng:</strong> Vietcombank</p>
                  <p><strong>Số tài khoản:</strong> 1234567890</p>
                  <p><strong>Chủ tài khoản:</strong> TRAN BAO - UR SPORT</p>
                  <p><strong>Nội dung:</strong> URS {Math.floor(Math.random()*10000)}</p>
                </div>
              )}
            </div>
          </section>
        </form>
      </div>

      <div className="checkout-sidebar">
        <div className="summary-card">
          <h3 style={{marginBottom:'1.5rem'}}>Tóm tắt đơn hàng</h3>
          <div style={{display:'flex', flexDirection:'column', gap:'1rem', marginBottom:'1.5rem'}}>
            {cart.map(item => (
              <div key={`${item.id}-${item.size}-${item.color}`} style={{display:'flex', justifyContent:'space-between', fontSize:'0.9rem'}}>
                <span style={{color:'#64748b'}}>{item.quantity}x {item.name} ({item.size})</span>
                <span style={{fontWeight:600}}>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-item"><span>Tạm tính</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="summary-item"><span>Phí vận chuyển</span><span>${shipping.toFixed(2)}</span></div>
          <div className="summary-total"><span>Tổng cộng</span><span>${total.toFixed(2)}</span></div>
          <button className="btn-place-order" onClick={handleSubmit}>ĐẶT HÀNG NGAY</button>
        </div>
      </div>
    </div>
  );
}

function SuccessScreen({ onBackToHome }) {
  return (
    <div className="success-screen">
      <div className="success-icon-wrap"><CheckCircle size={50}/></div>
      <h2 style={{fontSize:'2rem', fontWeight:800, marginBottom:'1rem'}}>Đặt hàng thành công!</h2>
      <p style={{color:'#64748b', fontSize:'1.1rem', marginBottom:'2.5rem'}}>
        Cảm ơn bạn đã tin tưởng UR Sport. Đơn hàng của bạn đang được xử lý và sẽ sớm được giao đến bạn.
      </p>
      <div style={{display:'flex', justifyContent:'center', gap:'1rem'}}>
        <button className="btn-primary" style={{padding:'1rem 2rem', borderRadius:'12px'}} onClick={onBackToHome}>
          Quay lại trang chủ
        </button>
      </div>
    </div>
  );
}

function UserHistory({ user, orders, onClose, onCancelOrder, onLogout }) {
  // Fallback to name match if userEmail is missing (for older test orders)
  const userOrders = orders.filter(o => 
    o.userEmail === user.email || 
    (!o.userEmail && o.customer === user.name)
  );
  
  return (
    <div className="user-history-overlay">
      <div className="user-history-card">
        <button className="sidebar-close" onClick={onClose}><X size={24} /></button>
        
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem'}}>
          <h2 style={{margin:0, display:'flex', alignItems:'center', gap:'0.75rem'}}>
            <List size={30} style={{color:'var(--color-primary)'}}/> Lịch sử đơn hàng
          </h2>
          <button className="btn-cancel-order" onClick={onLogout} style={{borderColor:'#ddd', color:'#666'}}>Đăng xuất</button>
        </div>

        <div className="user-info-banner" style={{background:'#f8fafc', padding:'1.5rem', borderRadius:'20px', marginBottom:'2rem', display:'flex', alignItems:'center', gap:'1rem'}}>
          <div className="user-avatar" style={{width:'60px', height:'60px', fontSize:'1.5rem'}}>{user.name.charAt(0)}</div>
          <div>
            <h3 style={{margin:0}}>{user.name}</h3>
            <p style={{margin:0, color:'#64748b', fontSize:'0.9rem'}}>{user.email || 'Google Account'}</p>
          </div>
        </div>

        <div className="order-history-list">
          {userOrders.length === 0 ? (
            <div style={{textAlign:'center', padding:'3rem', color:'#9ca3af'}}>
              <ShoppingCart size={48} style={{opacity:0.2, marginBottom:'1rem'}}/>
              <p>Bạn chưa có đơn hàng nào.</p>
            </div>
          ) : (
            [...userOrders].reverse().map(order => (
              <div key={order.id} className="order-history-item">
                <div className="order-history-header">
                  <div>
                    <span style={{fontWeight:800, fontSize:'1.1rem'}}>#{order.id}</span>
                    <span style={{marginLeft:'1rem', color:'#64748b', fontSize:'0.9rem'}}>{order.date}</span>
                  </div>
                  <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
                    <span className={`status-badge status-${order.status.toLowerCase()}`}>{order.status}</span>
                    {order.status === 'Pending' && (
                      <button className="btn-cancel-order" onClick={() => onCancelOrder(order.id)}>Hủy đơn</button>
                    )}
                  </div>
                </div>
                
                <div style={{display:'flex', flexDirection:'column', gap:'1rem', marginBottom:'1.5rem'}}>
                  {order.items?.map((item, i) => (
                    <div key={i} style={{display:'flex', gap:'1rem', alignItems:'center'}}>
                      <img src={item.image} alt={item.name} style={{width:'50px', height:'50px', borderRadius:'6px', objectFit:'cover'}} />
                      <div style={{flex:1}}>
                        <div style={{display:'flex', justifyContent:'space-between', fontSize:'0.9rem'}}>
                          <span>{item.quantity}x {item.name}</span>
                          <span style={{fontWeight:600}}>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <div style={{fontSize:'0.8rem', color:'#64748b'}}>
                          Size: {item.size} | Màu: {item.color}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'1px dashed #f3f4f6', paddingTop:'1rem', marginTop:'0.5rem'}}>
                  <span style={{fontSize:'0.85rem', color:'#64748b'}}>Thanh toán: {order.shipping?.paymentMethod || 'COD'}</span>
                  <span style={{fontWeight:800, fontSize:'1.1rem', color:'var(--color-primary)'}}>Tổng: ${order.total.toFixed(2)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  
  // Persisted States
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('ursport_admin_logged_in') === 'true';
  });
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ursport_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('ursport_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('ursport_orders');
    return saved ? JSON.parse(saved) : mockOrders;
  });

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isCheckout, setIsCheckout] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('ursport_admin_logged_in', isLoggedIn);
  }, [isLoggedIn]);

  useEffect(() => {
    if (user) localStorage.setItem('ursport_user', JSON.stringify(user));
    else localStorage.removeItem('ursport_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('ursport_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ursport_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    const handleLocationChange = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => { document.body.classList.toggle('dark-mode', isDarkMode); }, [isDarkMode]);
  useEffect(() => { window.scrollTo({top:0,behavior:'smooth'}); }, [selectedProduct, currentPath, isCheckout, isSuccess]);

  const handleAddToCart = (product, qty = 1, size, color, openCart = false) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.id === product.id && item.size === size && item.color === color);
      if (existingIdx > -1) {
        const newCart = [...prev];
        newCart[existingIdx].quantity += qty;
        return newCart;
      }
      return [...prev, { ...product, quantity: qty, size, color }];
    });
    if (openCart) setIsCartOpen(true);
  };

  const updateCartQty = (idx, delta) => {
    setCart(prev => {
      const newCart = [...prev];
      newCart[idx].quantity = Math.max(1, newCart[idx].quantity + delta);
      return newCart;
    });
  };

  const removeFromCart = (idx) => {
    setCart(prev => prev.filter((_, i) => i !== idx));
  };

  const handlePlaceOrder = (shippingInfo, items, total) => {
    if (!user) {
      alert('Vui lòng đăng nhập để đặt hàng');
      setShowAuthModal(true);
      return;
    }
    
    const newOrder = {
      id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
      customer: shippingInfo.name,
      userEmail: user.email, // Guaranteed to exist because of check above
      total: total,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      items: items.map(it => ({...it})), // Deep copy items
      shipping: {...shippingInfo}
    };
    setOrders(prev => [...prev, newOrder]);
    setCart([]);
    setIsCheckout(false);
    setIsSuccess(true);
  };

  const handleBackToHome = () => {
    setIsSuccess(false);
    setSelectedProduct(null);
  };

  const handleCancelOrder = (orderId) => {
    if (window.confirm('Bạn có chắc chắn muốn hủy đơn hàng này?')) {
      setOrders(prev => prev.map(o => o.id === orderId ? {...o, status: 'Cancelled'} : o));
    }
  };

  const handleLogout = () => {
    setUser(null);
    setShowHistoryModal(false);
  };

  // Pass orders setter to AdminPanel if needed, or manage in App
  const handleUpdateOrdersInAdmin = (updatedOrders) => {
    setOrders(updatedOrders);
  };

  // Handle /admin route
  if (currentPath === '/admin' || isAdminMode) {
    if (!isLoggedIn) {
      return <AdminLogin onLogin={() => setIsLoggedIn(true)} />;
    }
    return <AdminPanel orders={orders} setOrders={setOrders} onClose={() => {
      setIsAdminMode(false);
      setIsLoggedIn(false);
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
    }} />;
  }

  return (
    <div className="app-container">
      <SidebarMenu isOpen={isSidebarOpen} onClose={()=>setIsSidebarOpen(false)} />
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart} 
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckout(true);
        }}
      />
      <Header 
        toggleSidebar={()=>setIsSidebarOpen(true)} 
        isDetailPage={!!selectedProduct} 
        user={user}
        onLoginClick={() => setShowAuthModal(true)}
        onLogout={handleLogout}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onCartToggle={() => setIsCartOpen(true)}
        onProfileClick={() => setShowHistoryModal(true)}
      />
      <main>
        {isSuccess ? (
          <SuccessScreen onBackToHome={handleBackToHome} />
        ) : isCheckout ? (
          <Checkout 
            cart={cart} 
            onPlaceOrder={(shippingInfo, total) => handlePlaceOrder(shippingInfo, cart, total)} 
            onBack={() => setIsCheckout(false)} 
          />
        ) : selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onBack={()=>setSelectedProduct(null)} 
            onViewDetail={setSelectedProduct}
            user={user}
            onLoginClick={() => setShowAuthModal(true)}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <><Hero /><ProductList onViewDetail={setSelectedProduct} onAddToCart={handleAddToCart}/></>
        )}
      </main>
      <Footer onAdminToggle={() => {
        window.history.pushState({}, '', '/admin');
        setCurrentPath('/admin');
      }} />

      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)} 
          onLogin={(userData) => setUser(userData)} 
        />
      )}

      {showHistoryModal && user && (
        <UserHistory 
          user={user} 
          orders={orders} 
          onClose={() => setShowHistoryModal(false)} 
          onCancelOrder={handleCancelOrder}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;
