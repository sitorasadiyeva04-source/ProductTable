
import { useState } from "react";
import "./ProductList.css";

const initialProducts = [
  { id: 1, name: "iPhone 15", category: "Phone", price: 999, stock: 12 },
  { id: 2, name: "Samsung Galaxy S24", category: "Phone", price: 899, stock: 0 },
  { id: 3, name: "MacBook Air", category: "Laptop", price: 1299, stock: 8 },
  { id: 4, name: "HP Pavilion", category: "Laptop", price: 750, stock: 5 },
  { id: 5, name: "iPad Pro", category: "Tablet", price: 1099, stock: 0 },
  { id: 6, name: "AirPods Pro", category: "Accessories", price: 249, stock: 15 },
  { id: 7, name: "Apple Watch", category: "Accessories", price: 399, stock: 10 },
];

function ProductList() {
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("products")) || initialProducts;
    } catch {
      return initialProducts;
    }
  });

  const deleteProduct = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  const resetProducts = () => {
    setProducts(initialProducts);
    localStorage.setItem("products", JSON.stringify(initialProducts));
  };

  return (
    <div className="product-store">
      <header className="store-heading">
        <div>
          <h1>ProductStore</h1>
          <p>Inventory Management</p>
        </div>
      </header>

      <section className="product-card">
        <div className="product-top">
          <div>
            <h2>Product List</h2>
            <p>All products in your store</p>
          </div>
          <button className="reset-btn" onClick={resetProducts}>
            ↻ Reset
          </button>
        </div>

        <div className="table-wrapper">
          <table className="products-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="product-name">{product.name}</td>
                  <td>{product.category}</td>
                  <td className="price">${product.price}</td>
                  <td>{product.stock}</td>
                  <td>
                    <span className={`status ${product.stock > 0 ? "available" : "unavailable"}`}>
                      {product.stock > 0 ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default ProductList;
