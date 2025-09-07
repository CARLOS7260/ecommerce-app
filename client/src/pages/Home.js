import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Star, ShoppingBag, Smartphone, Laptop, Headphones, Camera } from 'lucide-react';

const Home = () => {
    const { data: featuredProducts } = useQuery('featured-products', () =>
        axios.get('/api/products?featured=true&limit=6').then(res => res.data)
    );

    const { data: categories } = useQuery('categories', () =>
        axios.get('/api/categories').then(res => res.data)
    );

    const categoryIcons = {
        'eletrônicos': <Smartphone size={48} />,
        'computadores': <Laptop size={48} />,
        'áudio': <Headphones size={48} />,
        'fotografia': <Camera size={48} />,
        'default': <ShoppingBag size={48} />
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                size={16}
                fill={i < rating ? '#ffc107' : 'none'}
                color={i < rating ? '#ffc107' : '#e9ecef'}
            />
        ));
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">Bem-vindo ao ShopApp</h1>
                        <p className="hero-subtitle">
                            Descubra os melhores produtos com preços incríveis e entrega rápida
                        </p>
                        <div className="hero-cta">
                            <Link to="/products" className="btn btn-primary" style={{ padding: '15px 30px' }}>
                                Ver Produtos
                            </Link>
                            <Link to="/products?featured=true" className="btn btn-secondary" style={{ padding: '15px 30px' }}>
                                Produtos em Destaque
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-section">
                <div className="container">
                    <h2 className="section-title">Produtos em Destaque</h2>
                    <div className="featured-grid">
                        {featuredProducts?.products?.map((product) => (
                            <div key={product._id} className="featured-card">
                                <img
                                    src={product.images[0] || '/api/placeholder/300/200'}
                                    alt={product.name}
                                    className="featured-image"
                                />
                                <div className="featured-content">
                                    <h3 className="featured-title">{product.name}</h3>
                                    <p className="featured-description">{product.description}</p>
                                    <div className="product-rating">
                                        <div className="stars">
                                            {renderStars(Math.floor(product.rating))}
                                        </div>
                                        <span className="rating-text">({product.reviews.length})</span>
                                    </div>
                                    <div className="product-price">R$ {product.price.toFixed(2)}</div>
                                    <Link
                                        to={`/products/${product._id}`}
                                        className="btn btn-primary"
                                        style={{ width: '100%' }}
                                    >
                                        Ver Detalhes
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '40px' }}>
                        <Link to="/products?featured=true" className="btn btn-outline">
                            Ver Todos os Destaques
                        </Link>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="categories-section">
                <div className="container">
                    <h2 className="section-title">Categorias</h2>
                    <div className="categories-grid">
                        {categories?.map((category) => (
                            <Link
                                key={category}
                                to={`/products?category=${encodeURIComponent(category)}`}
                                className="category-card"
                            >
                                <div className="category-icon">
                                    {categoryIcons[category.toLowerCase()] || categoryIcons.default}
                                </div>
                                <h3 className="category-title">{category}</h3>
                                <p className="category-count">Explore nossa seleção</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="newsletter">
                <div className="container">
                    <h2 className="newsletter-title">Fique por dentro das novidades!</h2>
                    <p className="newsletter-subtitle">
                        Receba ofertas exclusivas e seja o primeiro a saber sobre novos produtos
                    </p>
                    <form className="newsletter-form">
                        <input
                            type="email"
                            placeholder="Seu melhor email"
                            className="newsletter-input"
                            required
                        />
                        <button type="submit" className="newsletter-button">
                            Inscrever-se
                        </button>
                    </form>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <h3>Sobre o ShopApp</h3>
                            <p>
                                Somos uma loja online dedicada a oferecer os melhores produtos
                                com preços competitivos e excelente atendimento ao cliente.
                            </p>
                        </div>
                        <div className="footer-section">
                            <h3>Links Úteis</h3>
                            <Link to="/products">Produtos</Link>
                            <Link to="/products?featured=true">Destaques</Link>
                            <a href="#about">Sobre Nós</a>
                            <a href="#contact">Contato</a>
                        </div>
                        <div className="footer-section">
                            <h3>Suporte</h3>
                            <a href="#help">Central de Ajuda</a>
                            <a href="#shipping">Política de Envio</a>
                            <a href="#returns">Devoluções</a>
                            <a href="#privacy">Privacidade</a>
                        </div>
                        <div className="footer-section">
                            <h3>Contato</h3>
                            <p>Email: contato@shopapp.com</p>
                            <p>Telefone: (11) 99999-9999</p>
                            <p>Endereço: São Paulo, SP</p>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2024 ShopApp. Todos os direitos reservados.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
