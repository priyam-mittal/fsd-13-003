import { useCallback, useEffect, useState } from "react";
import Product from "./product";

const fetchProducts = async (signal) => {
  const resp = await fetch("https://dummyjson.com/products", { signal });
  if (!resp.ok) {
    throw new Error(`Unable to fetch products (status ${resp.status})`);
  }
  const data = await resp.json();
  return Array.isArray(data.products) ? data.products : [];
};

const ProductList = () => {
  const [mProducts, setMProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const loadData = useCallback(async (signal) => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const products = await fetchProducts(signal);
      if (!signal?.aborted) {
        setMProducts(products);
      }
    } catch (error) {
      if (error.name !== "AbortError" && !signal?.aborted) {
        console.error("Error fetching products:", error);
        setErrorMsg(error.message || "Failed to load products.");
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadData(controller.signal);
    return () => controller.abort();
  }, [loadData]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Bar: Heading */}
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Products Found :{" "}
          <span className="text-indigo-600">{mProducts.length}</span>
        </h1>
      </div>

      {/* Loading State */}
      {isLoading && (
        <p className="mb-6 text-sm text-gray-500">Loading products...</p>
      )}

      {/* Error State */}
      {errorMsg && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMsg}
        </div>
      )}

      {/* Products Grid */}
      <ul className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {mProducts.map((item) => (
          <li key={item.id} className="flex w-full justify-center">
            <Product {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;