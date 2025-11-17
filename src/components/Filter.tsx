import React from 'react';
import { FilterState } from '../types/Product';

interface FilterProps {
  filters: Omit<FilterState, 'currentPage' | 'searchTerm'>;
  onFilterChange: (filters: Omit<FilterState, 'currentPage' | 'searchTerm'>) => void;
}

const Filter: React.FC<FilterProps> = ({ filters, onFilterChange }) => {
  const handleChange = (key: keyof typeof filters, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFilterChange({
      category: '',
      minPrice: '',
      maxPrice: ''
    });
  };

  return (
    <div className="filter">
      <div className="filter-group">
        <label>Danh mục</label>
        <select
          value={filters.category}
          onChange={(e) => handleChange('category', e.target.value)}
        >
          <option value="">Tất cả</option>
          <option value="Điện tử">Điện tử</option>
          <option value="Quần áo">Quần áo</option>
          <option value="Đồ ăn">Đồ ăn</option>
          <option value="Sách">Sách</option>
          <option value="Khác">Khác</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Giá từ</label>
        <input
          type="number"
          placeholder="Min"
          value={filters.minPrice}
          onChange={(e) => handleChange('minPrice', e.target.value)}
          min="0"
        />
      </div>

      <div className="filter-group">
        <label>đến</label>
        <input
          type="number"
          placeholder="Max"
          value={filters.maxPrice}
          onChange={(e) => handleChange('maxPrice', e.target.value)}
          min="0"
        />
      </div>

      <button className="btn-clear" onClick={clearFilters}>
        Xóa bộ lọc
      </button>
    </div>
  );
};

export default Filter;