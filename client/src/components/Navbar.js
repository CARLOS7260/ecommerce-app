import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import useCartStore from '../store/cartStore';
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { getTotalItems } = useCartStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="logo">
                        ShopApp
                    </Link>

                    <div className="nav-links">
                        <Link to="/" className="nav-link">Início</Link>
                        <Link to="/products" className="nav-link">Produtos</Link>
                        <Link to="/products?featured=true" className="nav-link">Destaques</Link>
                    </div>

                    <form onSubmit={handleSearch} className="search-bar">
                        <input
                            type="text"
                            placeholder="Buscar produtos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />
                        <button type="submit" className="search-button">
                            <Search size={20} />
                        </button>
                    </form>

                    <div className="nav-actions">
                        <Link to="/cart" className="cart-icon">
                            <ShoppingCart size={24} />
                            {getTotalItems() > 0 && (
                                <span className="cart-badge">{getTotalItems()}</span>
                            )}
                        </Link>

                        {user ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <Link to="/orders" className="nav-link">
                                    <User size={20} style={{ marginRight: '5px' }} />
                                    Pedidos
                                </Link>
                                <span style={{ color: '#6c757d' }}>Olá, {user.firstName}!</span>
                                <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '8px 16px' }}>
                                    Sair
                                </button>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <Link to="/login" className="btn btn-outline" style={{ padding: '8px 16px' }}>
                                    Entrar
                                </Link>
                                <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px' }}>
                                    Cadastrar
                                </Link>
                            </div>
                        )}

                        <button
                            className="mobile-menu"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        background: 'white',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        padding: '20px',
                        zIndex: 1000
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                Início
                            </Link>
                            <Link to="/products" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                Produtos
                            </Link>
                            <Link to="/products?featured=true" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                Destaques
                            </Link>
                            {user && (
                                <Link to="/orders" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                    Pedidos
                                </Link>
                            )}
                            {!user && (
                                <>
                                    <Link to="/login" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                        Entrar
                                    </Link>
                                    <Link to="/register" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                                        Cadastrar
                                    </Link>
                                </>
                            )}
                            {user && (
                                <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '8px 16px', textAlign: 'left' }}>
                                    Sair
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
