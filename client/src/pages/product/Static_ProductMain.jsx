import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import data from "../product/Productdata.json";

export default function ProductList() {
  const allProducts = data.flatMap(category => category.products || []);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen  bg-gray-50">
      {/* Banner Section */}
      <section className="w-full bg-gray-600">
        {/* Desktop Banner */}
        <img 
          src="/assets/image/banner/rk-product.jpg" 
          alt="RK Products Banner"
          className="hidden sm:block w-full h-auto object-cover"
        />
        {/* Mobile Banner */}
        <img
          src="/assets/image/banner/product-mobile- view.jpg" // replace with your mobile banner path
          alt="RK Products Mobile Banner"
          className="block sm:hidden w-full h-[250px] object-fill"
        />
      </section>
      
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
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-lg"
                  onError={(e) => {
                    e.target.src = "/assets/image/placeholder.jpg"; // Fallback image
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
              
              {/* Specifications */}
              {/* <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-2">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                  </div>
                  <span className="text-xs text-gray-600">High Power</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-2">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                    </svg>
                  </div>
                  <span className="text-xs text-gray-600">Secure</span>
                </div>
              </div> */}
              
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
    </div>
  );
}
