import { useState } from "react";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const resp = await fetch("https://dummyjson.com/products");
      if (!resp.ok) {
        throw new Error(`Unable to fetch products (status ${resp.status})`);
      }
      const data = await resp.json();
      setProducts(data.products ?? []);
      console.log(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={fetchProducts}
        disabled={loading}
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Loading..." : "Load Products"}
      </button>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {products.length > 0 && (
        <ul className="list-disc pl-5 text-sm">
          {products.map((product) => (
            <li key={product.id}>
              {product.title} — ${product.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;