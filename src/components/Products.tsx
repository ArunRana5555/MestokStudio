import React, { useState } from 'react';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { LayoutGrid, List } from 'lucide-react'; // Or your icon library



const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isGridView, setIsGridView] = useState(true);
  const categories = ['All', 'Coffee', 'Tea', 'Cocktail', 'Dessert', 'Seasonal'];

  const products = [
    {
      id: 1,
      name: 'Vanilla Syrup',
      category: 'Coffee',
      price: '$8.99',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Classic vanilla flavor perfect for coffee and desserts'
    },
    {
      id: 2,
      name: 'Caramel Delight',
      category: 'Coffee',
      price: '$9.99',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/1187776/pexels-photo-1187776.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Rich caramel syrup with a smooth, buttery finish'
    },
    {
      id: 3,
      name: 'Lavender Honey',
      category: 'Tea',
      price: '$11.99',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Floral lavender with natural honey sweetness'
    },
    {
      id: 4,
      name: 'Passion Fruit',
      category: 'Cocktail',
      price: '$10.99',
      rating: 4.6,
      image: 'https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Tropical passion fruit for exotic cocktails'
    },
    {
      id: 5,
      name: 'Chocolate Mint',
      category: 'Dessert',
      price: '$9.49',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1187776/pexels-photo-1187776.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Decadent chocolate with refreshing mint'
    },
    {
      id: 6,
      name: 'Pumpkin Spice',
      category: 'Seasonal',
      price: '$12.99',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Warm autumn spices with pumpkin flavor'
    },
    {
      id: 7,
      name: 'Lavender Honey',
      category: 'Tea',
      price: '$11.99',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Floral lavender with natural honey sweetness'
    },
    {
      id: 8,
      name: 'Lavender Honey',
      category: 'Tea',
      price: '$11.99',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Floral lavender with natural honey sweetness'
    },
    {
      id: 9,
      name: 'Lavender Honey',
      category: 'Tea',
      price: '$11.99',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Floral lavender with natural honey sweetness'
    },
    {
      id: 10,
      name: 'Lavender Honey',
      category: 'Tea',
      price: '$11.99',
      rating: 4.7,
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop',
      description: 'Floral lavender with natural honey sweetness'
    },
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <section id="products" className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Premium Collection
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our artisanal syrups crafted with the finest ingredients to elevate every sip
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-amber-100 hover:text-amber-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {/* Mobile Layout Toggle (visible below lg only) */}
<div className="flex justify-end mb-4 lg:hidden">
  <div className="flex items-center gap-2 bg-white shadow-sm rounded-full px-2 py-1">
    <button
      onClick={() => setIsGridView(true)}
      className={`p-2 rounded-full ${isGridView ? 'bg-amber-600 text-white' : 'text-gray-600'}`}
    >
      <LayoutGrid className="h-5 w-5" />
    </button>
    <button
      onClick={() => setIsGridView(false)}
      className={`p-2 rounded-full ${!isGridView ? 'bg-amber-600 text-white' : 'text-gray-600'}`}
    >
      <List className="h-5 w-5" />
    </button>
  </div>
</div>

        <div className={`grid gap-6 lg:gap-8 ${
    isGridView ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
  }`}>
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* <div className="absolute top-4 right-4">
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300">
                    <Heart className="h-5 w-5 text-gray-700 hover:text-red-500" />
                  </button>
                </div> */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  {/* <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm font-medium rounded-full">
                    {product.category}
                  </span> */}
                  {/* <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                  </div> */}
                </div>

                {/* <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3> */}
                <p className="text-gray-600 mb-4">{product.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-amber-600">{product.price}</span>
                  {/* <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors duration-300">
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </button> */}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-colors duration-300 transform hover:scale-105">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;