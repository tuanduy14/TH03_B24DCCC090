import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';
import ProductForm from '../components/ProductForm';

const AddProduct: React.FC = () => {
  const navigate = useNavigate();
  const { addProduct } = useProduct();

  const handleSubmit = (productData: any) => {
    addProduct(productData);
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="add-product">
      <div className="page-header">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Quay lại
        </button>
        <h1>Thêm sản phẩm mới</h1>
      </div>
      
      <div className="form-container">
        <ProductForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default AddProduct;