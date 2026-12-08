import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function App() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });

  async function fetchProducts() {
    setMessage({ text: "Fetching products...", type: "info" });

    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
      setMessage({ text: "Products fetched successfully!", type: "success" });
    } catch (error) {
      setMessage({
        text: `Error fetching products: ${error.message}`,
        type: "error"
      });
    }
  }

  async function addProduct() {
    const newProduct = {
      title: "Wireless Headphones",
      body: "Bluetooth headphones with noise cancellation"
    };

    setMessage({ text: "Adding product...", type: "info" });

    try {
      const response = await axios.post(API_URL, newProduct);
      setProducts((currentProducts) => [response.data, ...currentProducts]);
      setMessage({ text: "Product added successfully!", type: "success" });
    } catch (error) {
      setMessage({
        text: `Error adding product: ${error.message}`,
        type: "error"
      });
    }
  }

  async function updateProduct() {
    const updatedDetails = {
      title: "Updated Laptop",
      body: "Laptop with 16GB RAM and 512GB SSD"
    };

    setMessage({ text: "Updating product 1...", type: "info" });

    try {
      const response = await axios.put(`${API_URL}/1`, updatedDetails);

      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === 1
            ? { ...product, ...response.data }
            : product
        )
      );

      setMessage({ text: "Product 1 updated successfully!", type: "success" });
    } catch (error) {
      setMessage({
        text: `Error updating product: ${error.message}`,
        type: "error"
      });
    }
  }

  async function deleteProduct() {
    setMessage({ text: "Deleting product 1...", type: "info" });

    try {
      await axios.delete(`${API_URL}/1`);

      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.id !== 1)
      );

      setMessage({ text: "Product 1 deleted successfully!", type: "success" });
    } catch (error) {
      setMessage({
        text: `Error deleting product: ${error.message}`,
        type: "error"
      });
    }
  }

  return (
    <main className="app-container">
      <h1>Product Management System</h1>
      <p className="subtitle">Manage products using Axios and JSONPlaceholder.</p>

      <div className="button-row">
        <button className="fetch-button" onClick={fetchProducts}>
          Fetch Products
        </button>
        <button className="add-button" onClick={addProduct}>
          Add Product
        </button>
        <button className="update-button" onClick={updateProduct}>
          Update Product
        </button>
        <button className="delete-button" onClick={deleteProduct}>
          Delete Product
        </button>
      </div>

      {message.text && (
        <p className={`message ${message.type}`} role="status">
          {message.text}
        </p>
      )}

      <section>
        <h2>Product List</h2>

        {products.length === 0 ? (
          <p>Click “Fetch Products” to display the products.</p>
        ) : (
          <div className="product-list">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <p><strong>ID:</strong> {product.id}</p>
                <p><strong>Product Name:</strong> {product.title}</p>
                <p><strong>Description:</strong> {product.body}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;