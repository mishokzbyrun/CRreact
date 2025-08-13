import React from 'react';

type Category = 'electronics' | 'clothes' | 'books';

interface Product {
  id: number;
  title: string;
  price: number;
  category: Category;
}

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
}

const cardStyle: React.CSSProperties = {
  border: '1px solid #ccc',
  padding: '12px',
  borderRadius: '8px',
  margin: '8px',
  backgroundColor: '#f9f9f9'
};

 const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete }) => {
  return (
    <div style={cardStyle}>
      <h3>{product.title}</h3>
      <p>💰 Ціна: {product.price}₴</p>
      <p>📦 Категорія: {product.category}</p>
      <button onClick={() => onDelete(product.id)}>Видалити</button>
    </div>
  );
};
export default ProductCard