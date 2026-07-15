import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getProducts } from "../../services/productService";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

export default function ProductList() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setAllProducts(data);
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setLoading(false);
        setIsVisible(true);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen  bg-gray-50">
      {/* Banner Section */}
      <section className="w-full bg-gray-600">
        <img
          src="/assets/image/banner/rk-product.jpg"
          alt="RK Products Banner"
          className="hidden sm:block w-full h-auto object-cover"
        />
        <img
          src="/assets/image/banner/product-mobile- view.jpg"
          alt="RK Products Mobile Banner"
          className="block sm:hidden w-full h-[250px] object-fill"
        />
      </section>

      {loading ? (
        <p className="text-center text-gray-500 py-12">Loading products...</p>
      ) : (
        <>
          {/* Products Grid */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 md:p-8">
            {allProducts.map((product, index) => (
              <div
                key={product.id}
                className={`bg-white rounded-xl overflow-hidden border border-gray-200 shadow-md transform transition-all duration-700 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                } hover:shadow-xl hover:-translate-y-2`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Image Section */}
                <div className="relative p-4 bg-gray-50 border-b">
                  <div className="relative h-48 w-full">
                    <img
                      src={`${API_ORIGIN}${product.image}`}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-lg"
                      onError={(e) => {
                        e.target.src = "/assets/image/placeholder.jpg";
                      }}
                    />
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h2 className="text-lg font-bold text-gray-800 line-clamp-2">{product.name}</h2>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.generalUse || product.productType || 'Industrial equipment for professional use'}
                  </p>

                  {/* Action Button */}
                  <Link
                    to={`/product/${product.id}`}
                    className="block text-center bg-gradient-to-r from-blue-700 to-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/40 hover:from-blue-600 hover:to-blue-700 text-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {allProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}