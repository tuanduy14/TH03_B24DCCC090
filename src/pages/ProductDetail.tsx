import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById } = useProduct();

  const product = id ? getProductById(parseInt(id)) : undefined;

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  if (!product) {
    return (
      <div className="product-detail">
        <div className="not-found">
          <h2>Không tìm thấy sản phẩm</h2>
          <button onClick={() => navigate('/')} className="btn-primary">
            Quay về trang chủ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <button onClick={() => navigate('/')} className="btn-back">
        ← Quay lại
      </button>
      
      <div className="detail-card">
        <h1>{product.ten}</h1>
        
        <div className="detail-info">
          <div className="info-group">
            <label>Danh mục:</label>
            <span>{product.danhMuc}</span>
          </div>
          
          <div className="info-group">
            <label>Giá:</label>
            <span className="price">{formatPrice(product.gia)}</span>
          </div>
          
          <div className="info-group">
            <label>Số lượng:</label>
            <span>{product.soLuong}</span>
          </div>
          
          <div className="info-group">
            <label>Mô tả:</label>
            <p className="description">{product.moTa}</p>
          </div>
        </div>

        <div className="detail-actions">
          <button 
            onClick={() => navigate(`/edit/${product.id}`)}
            className="btn-primary"
          >
            Chỉnh sửa
          </button>
          <button 
            onClick={() => navigate('/')}
            className="btn-secondary"
          >
            Quay về
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;