import React, { useState, useEffect } from 'react';
import { Product, ProductFormData } from '../types/Product';

interface ProductFormProps {
  product?: Product;
  onSubmit: (productData: Omit<Product, 'id'>) => void;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<ProductFormData>({
    ten: '',
    danhMuc: '',
    gia: '',
    soLuong: '',
    moTa: ''
  });
  const [errors, setErrors] = useState<Partial<ProductFormData>>({});

  useEffect(() => {
    if (product) {
      setFormData({
        ten: product.ten,
        danhMuc: product.danhMuc,
        gia: product.gia.toString(),
        soLuong: product.soLuong.toString(),
        moTa: product.moTa
      });
    }
  }, [product]);

  const validateForm = (): boolean => {
    const newErrors: Partial<ProductFormData> = {};

    if (!formData.ten.trim()) {
      newErrors.ten = 'Tên sản phẩm là bắt buộc';
    } else if (formData.ten.trim().length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }

    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Danh mục là bắt buộc';
    }

    if (!formData.gia) {
      newErrors.gia = 'Giá là bắt buộc';
    } else if (isNaN(Number(formData.gia)) || Number(formData.gia) <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }

    if (!formData.soLuong) {
      newErrors.soLuong = 'Số lượng là bắt buộc';
    } else if (isNaN(Number(formData.soLuong)) || !Number.isInteger(Number(formData.soLuong)) || Number(formData.soLuong) <= 0) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({
        ten: formData.ten.trim(),
        danhMuc: formData.danhMuc as Product['danhMuc'],
        gia: Number(formData.gia),
        soLuong: Number(formData.soLuong),
        moTa: formData.moTa.trim()
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof ProductFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="form-group">
        <label htmlFor="ten">Tên sản phẩm *</label>
        <input
          type="text"
          id="ten"
          name="ten"
          value={formData.ten}
          onChange={handleChange}
          className={errors.ten ? 'error' : ''}
        />
        {errors.ten && <span className="error-message">{errors.ten}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="danhMuc">Danh mục *</label>
        <select
          id="danhMuc"
          name="danhMuc"
          value={formData.danhMuc}
          onChange={handleChange}
          className={errors.danhMuc ? 'error' : ''}
        >
          <option value="">Chọn danh mục</option>
          <option value="Điện tử">Điện tử</option>
          <option value="Quần áo">Quần áo</option>
          <option value="Đồ ăn">Đồ ăn</option>
          <option value="Sách">Sách</option>
          <option value="Khác">Khác</option>
        </select>
        {errors.danhMuc && <span className="error-message">{errors.danhMuc}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="gia">Giá (VND) *</label>
        <input
          type="number"
          id="gia"
          name="gia"
          value={formData.gia}
          onChange={handleChange}
          className={errors.gia ? 'error' : ''}
          min="0"
        />
        {errors.gia && <span className="error-message">{errors.gia}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="soLuong">Số lượng *</label>
        <input
          type="number"
          id="soLuong"
          name="soLuong"
          value={formData.soLuong}
          onChange={handleChange}
          className={errors.soLuong ? 'error' : ''}
          min="1"
          step="1"
        />
        {errors.soLuong && <span className="error-message">{errors.soLuong}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="moTa">Mô tả</label>
        <textarea
          id="moTa"
          name="moTa"
          value={formData.moTa}
          onChange={handleChange}
          rows={4}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {product ? 'Cập nhật' : 'Thêm sản phẩm'}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Hủy
        </button>
      </div>
    </form>
  );
};

export default ProductForm;