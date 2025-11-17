import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';
import { FilterState } from '../types/Product';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import Pagination from '../components/Pagination';

const Home: React.FC = () => {
  const { state } = useProduct();
  const navigate = useNavigate();
  
  const [filters, setFilters] = useState<FilterState>({
    searchTerm: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    currentPage: 1
  });

  const productsPerPage = 6;

  const filteredProducts = useMemo(() => {
    return state.products.filter(product => {
      const matchesSearch = product.ten.toLowerCase().includes(filters.searchTerm.toLowerCase());
      const matchesCategory = !filters.category || product.danhMuc === filters.category;
      const matchesMinPrice = !filters.minPrice || product.gia >= Number(filters.minPrice);
      const matchesMaxPrice = !filters.maxPrice || product.gia <= Number(filters.maxPrice);

      return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
    });
  }, [state.products, filters.searchTerm, filters.category, filters.minPrice, filters.maxPrice]);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const currentProducts = filteredProducts.slice(
    (filters.currentPage - 1) * productsPerPage,
    filters.currentPage * productsPerPage
  );

  const handleSearchChange = (searchTerm: string) => {
    setFilters(prev => ({ ...prev, searchTerm, currentPage: 1 }));
  };

  const handleFilterChange = (newFilters: Omit<FilterState, 'currentPage' | 'searchTerm'>) => {
    setFilters(prev => ({ ...prev, ...newFilters, currentPage: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, currentPage: page }));
  };

  return (
    <div className="home">
      <div className="home-header">
        <h1>Quản lý sản phẩm</h1>
        <button 
          className="btn-primary"
          onClick={() => navigate('/add')}
        >
          Thêm sản phẩm
        </button>
      </div>

      <div className="controls">
        <SearchBar 
          searchTerm={filters.searchTerm}
          onSearchChange={handleSearchChange}
        />
        <Filter
          filters={{
            category: filters.category,
            minPrice: filters.minPrice,
            maxPrice: filters.maxPrice
          }}
          onFilterChange={handleFilterChange}
        />
      </div>

      <div className="products-grid">
        {currentProducts.length > 0 ? (
          currentProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="no-products">
            <p>Không tìm thấy sản phẩm nào.</p>
          </div>
        )}
      </div>

      {filteredProducts.length > 0 && (
        <Pagination
          currentPage={filters.currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalProducts={filteredProducts.length}
          productsPerPage={productsPerPage}
        />
      )}
    </div>
  );
};

export default Home;