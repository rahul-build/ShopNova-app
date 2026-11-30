import { useEffect, useState } from "react";

const API_URL = import.meta.env.DEV ? "http://localhost:8000" : "";
function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
async function fetchProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);

    if (!response.ok) {
      throw new Error("Unable to load products");
    }

    const data = await response.json();
    setProducts(data);
    setError("");
  } catch (err) {
    setError(err.message);
  }
}

    useEffect(() => {
      async function loadProducts() {
        await fetchProducts();
      }

      loadProducts();
    }, []);

  async function addProduct(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          price: Number(price),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add product");
      }

      setName("");
      setDescription("");
      setPrice("");

      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900">ShopNova</h1>
          <p className="mt-2 text-slate-500">
            Simple cloud-native e-commerce platform
          </p>
        </header>

        <section className="mb-10 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">Add Product</h2>

          <form onSubmit={addProduct} className="grid gap-4">
            <input
              className="rounded-lg border p-3"
              placeholder="Product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={150}
            />

            <input
              className="rounded-lg border p-3"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <input
              className="rounded-lg border p-3"
              type="number"
              min="0"
              step="0.01"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />

            <button
              disabled={loading}
              className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Adding..." : "Add Product"}
            </button>
          </form>
        </section>

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Products</h2>

            <button
              onClick={fetchProducts}
              className="rounded-lg bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
            >
              Refresh
            </button>
          </div>

          {error && (
            <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
              {error}
            </p>
          )}

          {products.length === 0 && !error && (
            <p className="text-slate-500">No products found.</p>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article key={product.id} className="rounded-lg border p-5">
                <h3 className="text-lg font-semibold">{product.name}</h3>

                <p className="mt-2 text-sm text-slate-500">
                  {product.description}
                </p>

                <p className="mt-4 font-bold text-blue-600">
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
