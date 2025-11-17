import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product, ProductState, ProductAction } from '../types/Product';

const initialProducts: Product[] = [
  { id: 1, ten: 'iPhone 15 Pro', danhMuc: 'Điện tử', gia: 25000000, soLuong: 10, moTa: 'iPhone 15 Pro 256GB' },
  { id: 2, ten: 'Samsung Galaxy S24', danhMuc: 'Điện tử', gia: 22000000, soLuong: 15, moTa: 'Samsung Galaxy S24 Ultra' },
  { id: 3, ten: 'Áo Thun Nam', danhMuc: 'Quần áo', gia: 150000, soLuong: 50, moTa: 'Áo thun cotton 100%' },
  { id: 4, ten: 'Quần Jean Nữ', danhMuc: 'Quần áo', gia: 350000, soLuong: 30, moTa: 'Quần jean slim fit' },
  { id: 5, ten: 'Bánh Pizza', danhMuc: 'Đồ ăn', gia: 120000, soLuong: 20, moTa: 'Pizza hải sản size L' },
  { id: 6, ten: 'Cà Phê Arabica', danhMuc: 'Đồ ăn', gia: 80000, soLuong: 100, moTa: 'Cà phê hạt rang xay' },
  { id: 7, ten: 'Nhà Giả Kim', danhMuc: 'Sách', gia: 75000, soLuong: 25, moTa: 'Tiểu thuyết nổi tiếng' },
  { id: 8, ten: 'Đắc Nhân Tâm', danhMuc: 'Sách', gia: 65000, soLuong: 40, moTa: 'Sách self-help kinh điển' },
  { id: 9, ten: 'Bàn Phím Cơ', danhMuc: 'Điện tử', gia: 1200000, soLuong: 12, moTa: 'Bàn phím cơ gaming' },
  { id: 10, ten: 'Túi Xách Da', danhMuc: 'Khác', gia: 850000, soLuong: 8, moTa: 'Túi xách da thật' },
  { id: 11, ten: 'Tai Nghe Bluetooth', danhMuc: 'Điện tử', gia: 950000, soLuong: 18, moTa: 'Tai nghe chụp tai' },
  { id: 12, ten: 'Áo Khoác Nam', danhMuc: 'Quần áo', gia: 450000, soLuong: 22, moTa: 'Áo khoác gió chống nước' }
];

const initialState: ProductState = {
  products: initialProducts,
  loading: false
};

const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        )
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload)
      };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

interface ProductContextType {
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  getProductById: (id: number) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Math.max(0, ...state.products.map(p => p.id)) + 1
    };
    dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
  };

  const updateProduct = (product: Product) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: product });
  };

  const deleteProduct = (id: number) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: id });
  };

  const getProductById = (id: number): Product | undefined => {
    return state.products.find(product => product.id === id);
  };

  return (
    <ProductContext.Provider value={{
      state,
      dispatch,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductById
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
};