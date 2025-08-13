import React, { useState } from 'react';
import  ProductCard  from "./components/ProductCard"

type Category = 'electronics' | 'clothes' | 'books';

interface Product {
  id: number;
  title: string;
  price: number;
  category: Category;
}

const initialProducts: Product[] = [
  { id: 1, title: 'Ноутбук', price: 25000, category: 'electronics' },
  { id: 2, title: 'Футболка', price: 500, category: 'clothes' },
  { id: 3, title: 'Книга з програмування', price: 300, category: 'books' }
];

export default function App() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [title, setTitle] = useState<string>('');
  const [price, setPrice] = useState<number>(0);
  const [category, setCategory] = useState<Category>('electronics');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || price <= 0) return;

    const newProduct: Product = {
      id: Date.now(),
      title,
      price,
      category
    };

    setProducts(prev => [...prev, newProduct]);
    setTitle('');
    setPrice(0);
    setCategory('electronics');
  };

  const handleDelete = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>🛍️ Міні-каталог товарів</h1>

      <form onSubmit={handleAdd} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Назва товару"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Ціна"
          value={price}
          onChange={e => setPrice(Number(e.target.value))}
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value as Category)}
        >
          <option value="electronics">Електроніка</option>
          <option value="clothes">Одяг</option>
          <option value="books">Книги</option>
        </select>
        <button type="submit">Додати</button>
      </form>

      {products.map(product => (
        <ProductCard key={product.id} product={product} onDelete={handleDelete} />
      ))}
    </div>
  );
}