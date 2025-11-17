import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types/Product';
import { useProduct } from '../context/ProductContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { deleteProduct } = useProduct();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      deleteProduct(product.id);
    }
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div 
      className="product-card"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      <div className="product-header">
        <h3 className="product-name">{product.ten}</h3>
        <span className="product-category">{product.danhMuc}</span>
      </div>
      <div className="product-info">
        <p className="product-price">{formatPrice(product.gia)}</p>
        <p className="product-quantity">Số lượng: {product.soLuong}</p>
      </div>
      <p className="product-description">{product.moTa}</p>
      <div className="product-actions">
        <button 
          className="btn-edit"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/edit/${product.id}`);
          }}
        >
          Sửa
        </button>
        <button 
          className="btn-delete"
          onClick={handleDelete}
        >
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;