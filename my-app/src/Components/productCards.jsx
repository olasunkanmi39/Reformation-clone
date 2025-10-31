
import React from "react";

// Reusable component that accepts a "products" prop
const ProductCards = ({ products, sectionTitle }) => {
  return (
    <section className="relative max-x-xl mx-auto px-4 py-7 h-[90vh] w-full " >
      {/* Optional Section Title */}
      {sectionTitle && (
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-3">
          {sectionTitle}
        </h2>
      )}

      {/* Product Grid */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7 w-full h-[] overflow-hidden" >
        {products.map((product) => (
          <div
            key={product.id}
            className="text-center bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[500px] object-cover transition-transform duration-500 hover:scale-105 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7 "
              />
            </div>
            <h3 className="mt-4 text-base font-medium grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-4">{product.name}</h3>
            <p className="text-sm mt-1 text-gray-700 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-4">{product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCards;
