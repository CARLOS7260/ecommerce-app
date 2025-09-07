import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Star, Filter, Grid, List } from 'lucide-react';
import useCartStore from '../store/cartStore';
import toast from 'react-hot-toast';

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('newest');
    const [priceRange, setPriceRange] = useState([0, 1000]);

    const { addItem } = useCartStore();

    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');
    const page = searchParams.get('page') || 1;

    const { data: productsData, isLoading } = useQuery(
        ['products', { category, search, featured, page, sortBy }],
        () => {
            const params = new URLSearchParams();
            if (category) params.append('category', category);
            if (search) params.append('search', search);
            if (featured) params.append('featured', featured);
            params.append('page', page);
            params.append('limit', 12);

            return axios.get(`/api/products?${params}`).then(res => res.data);
        }
    );

    const { data: categories } = useQuery('categories', () =>
        axios.get('/api/categories').then(res => res.data)
    );

    const handleAddToCart = (product) => {
        addItem(product, 1);
        toast.success(`${product.name} adicionado ao carrinho!`);
    };

    const handleSortChange = (newSort) => {
        setSortBy(newSort);
        setSearchParams(prev => {
            prev.set('sort', newSort);
            return prev;
        });
    };

    const handleCategoryFilter = (newCategory) => {
        setSearchParams(prev => {
            if (newCategory) {
                prev.set('category', newCategory);
            } else {
                prev.delete('category');
            }
            prev.delete('page');
            return prev;
        });
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                size={14}
                fill={i < rating ? '#ffc107' : 'none'}
                color={i < rating ? '#ffc107' : '#e9ecef'}
            />
        ));
    };

    if (isLoading) {
        return (
            <div className="loading">
                <div>Carregando produtos...</div>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
            <div style={{ display: 'flex', gap: '30px' }}>
                {/* Sidebar */}
                <div style={{ width: '250px', flexShrink: 0 }}>
                    <div className="card">
                        <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Filter size={20} />
                            Filtros
                        </h3>

                        <div className="form-group">
                            <label className="form-label">Categoria</label>
                            <select
                                value={category || ''}
                                onChange={(e) => handleCategoryFilter(e.target.value)}
                                className="form-select"
                            >
                                <option value="">Todas as categorias</option>
                                {categories?.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Faixa de Preço</label>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <input
                                    type="number"
                                    value={priceRange[0]}
                                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                                    className="form-input"
                                    placeholder="Min"
                                    style={{ width: '80px' }}
                                />
                                <span>-</span>
                                <input
                                    type="number"
                                    value={priceRange[1]}
                                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                    className="form-input"
                                    placeholder="Max"
                                    style={{ width: '80px' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div style={{ flex: 1 }}>
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                        <div>
                            <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#2c3e50', marginBottom: '5px' }}>
                                {category ? `Produtos - ${category}` :
                                    search ? `Resultados para "${search}"` :
                                        featured ? 'Produtos em Destaque' : 'Todos os Produtos'}
                            </h1>
                            <p style={{ color: '#6c757d' }}>
                                {productsData?.total || 0} produtos encontrados
                            </p>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <select
                                value={sortBy}
                                onChange={(e) => handleSortChange(e.target.value)}
                                className="form-select"
                                style={{ width: '150px' }}
                            >
                                <option value="newest">Mais recentes</option>
                                <option value="price-low">Menor preço</option>
                                <option value="price-high">Maior preço</option>
                                <option value="rating">Melhor avaliados</option>
                            </select>

                            <div style={{ display: 'flex', border: '1px solid #e9ecef', borderRadius: '8px', overflow: 'hidden' }}>
                                <button
                                    onClick={() => setViewMode('grid')}
                                    style={{
                                        padding: '10px',
                                        background: viewMode === 'grid' ? '#667eea' : 'white',
                                        color: viewMode === 'grid' ? 'white' : '#495057',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <Grid size={20} />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    style={{
                                        padding: '10px',
                                        background: viewMode === 'list' ? '#667eea' : 'white',
                                        color: viewMode === 'list' ? 'white' : '#495057',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <List size={20} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Products Grid */}
                    <div className={viewMode === 'grid' ? 'grid grid-3' : 'grid grid-1'}>
                        {productsData?.products?.map((product) => (
                            <div key={product._id} className="product-card">
                                <Link to={`/products/${product._id}`}>
                                    <img
                                        src={product.images[0] || '/api/placeholder/300/200'}
                                        alt={product.name}
                                        className="product-image"
                                    />
                                </Link>
                                <div className="product-info">
                                    <Link to={`/products/${product._id}`} style={{ textDecoration: 'none' }}>
                                        <h3 className="product-title">{product.name}</h3>
                                    </Link>
                                    <p className="product-description">{product.description}</p>

                                    <div className="product-rating">
                                        <div className="stars">
                                            {renderStars(Math.floor(product.rating))}
                                        </div>
                                        <span className="rating-text">({product.reviews.length})</span>
                                    </div>

                                    <div className="product-price">R$ {product.price.toFixed(2)}</div>

                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <Link
                                            to={`/products/${product._id}`}
                                            className="btn btn-outline"
                                            style={{ flex: 1, textAlign: 'center' }}
                                        >
                                            Ver Detalhes
                                        </Link>
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="btn btn-primary"
                                            style={{ flex: 1 }}
                                        >
                                            Adicionar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    {productsData?.totalPages > 1 && (
                        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px', gap: '10px' }}>
                            {Array.from({ length: productsData.totalPages }, (_, i) => i + 1).map((pageNum) => (
                                <button
                                    key={pageNum}
                                    onClick={() => setSearchParams(prev => {
                                        prev.set('page', pageNum);
                                        return prev;
                                    })}
                                    style={{
                                        padding: '10px 15px',
                                        border: pageNum === parseInt(page) ? '2px solid #667eea' : '1px solid #e9ecef',
                                        background: pageNum === parseInt(page) ? '#667eea' : 'white',
                                        color: pageNum === parseInt(page) ? 'white' : '#495057',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        fontWeight: pageNum === parseInt(page) ? '600' : '400'
                                    }}
                                >
                                    {pageNum}
                                </button>
                            ))}
                        </div>
                    )}

                    {productsData?.products?.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                            <div style={{ fontSize: '48px', marginBottom: '20px' }}>🔍</div>
                            <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '10px', color: '#2c3e50' }}>
                                Nenhum produto encontrado
                            </h3>
                            <p style={{ color: '#6c757d', marginBottom: '30px' }}>
                                Tente ajustar os filtros ou buscar por outros termos
                            </p>
                            <Link to="/products" className="btn btn-primary">
                                Ver Todos os Produtos
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;
