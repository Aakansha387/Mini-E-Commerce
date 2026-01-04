import { useState, useMemo } from "react";
import productsData from "./data/products";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Filters from "./components/Filters";

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const filteredProducts = useMemo(() => {
    let list = [...productsData];

    if (search) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      list = list.filter(p => p.category === category);
    }

    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);

    return list;
  }, [search, category, sort]);

  const addToCart = product => {
    setCart(prev => {
      const item = prev.find(i => i.id === product.id);
      if (item) {
        if (item.qty < product.stock) {
          return prev.map(i =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return prev;
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty, stock) => {
    if (qty < 1 || qty > stock) return;
    setCart(prev =>
      prev.map(i => (i.id === id ? { ...i, qty } : i))
    );
  };

  const removeItem = id => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div className="container">
      <h1>Mini E-Commerce</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        setSort={setSort}
      />

      <div className="main">
        <ProductList products={filteredProducts} addToCart={addToCart} />
        <Cart cart={cart} updateQty={updateQty} removeItem={removeItem} />
      </div>
    </div>
  );
}
