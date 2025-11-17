import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';
import ProductForm from '../components/ProductForm';

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, updateProduct } = useProduct();

  const product = id ? getProductById(parseInt(id)) : undefined;

  const handleSubmit = (productData: any) => {
    if (product) {
      updateProduct({
        ...productData,
        id: product.id
      });
      navigate('/');
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (!product) {
    return (
      <div className="edit-product">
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
    <div className="edit-product">
      <div className="page-header">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Quay lại
        </button>
        <h1>Chỉnh sửa sản phẩm</h1>
      </div>
      
      <div className="form-container">
        <ProductForm
          product={product}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default EditProduct;