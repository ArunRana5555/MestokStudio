import React, { useState } from 'react';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import image1 from '../assets/1_1_729b647c-30a6-40f9-8c72-66f22626ce46_400x.jpg';
import image2 from '../assets/1_2_2f8839d2-d96a-4196-8f65-3dde94aff0d3_600x.webp';
import image3 from '../assets/1_80df5c04-6c81-416f-8a77-e6ba8e497291_600x.webp';
import image4 from '../assets/2_1_34ecd9b2-cbc0-4db7-8147-c7c2726e445c_400x.webp';
import { LayoutGrid, List } from 'lucide-react'; // Or your icon library



const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isGridView, setIsGridView] = useState(true);
  const [visibleCount, setVisibleCount] = useState(12);

  const categories = ['All', 'Saree', 'Upper Set', 'Lower Set', 'Kurtas', 'Sharara', 'Jacket Set'];

  const products = [
    {
      id: 1,
      name: "Siyaahi Rudrika Saree Set",
      category: "Saree",
      price: "₹1,45,500",
      image: image4,
      description: "Black designer saree with embellished blouse"
    },
    {
      id: 2,
      name: "Gulaban Zuri Cape Set",
      category: "Saree",
      price: "₹69,500",
      image: image1,
      description: "Pastel pink floral embroidered cape set"
    },
    {
      id: 3,
      name: "Kalamkari Anushtha Lehenga Set",
      category: "Saree",
      price: "₹89,500",
      image: image2,
      description: "Traditional kalamkari hand printed lehenga"
    },
    {
      id: 4,
      name: "Prakriti Ayra Lehenga Set",
      category: "Saree",
      price: "₹1,59,500",
      image: image3,
      description: "Mint green custom designer lehenga set"
    },
    {
      id: 5,
      name: "Rose Gold Tissue Saree",
      category: "Saree",
      price: "₹75,000",
      image: image4,
      description: "Rose-gold shimmer tissue silk saree"
    },
    {
      id: 6,
      name: "Champagne Embroidered Lehenga",
      category: "Saree",
      price: "₹1,25,000",
      image: 'https://www.torani.in/cdn/shop/files/j_400x.png?v=1747213622',
      description: "Ivory champagne hand embroidered lehenga"
    },
    {
      id: 7,
      name: "Ivory Lucknowi Anarkali",
      category: "Saree",
      price: "₹55,000",
      image: 'https://www.torani.in/cdn/shop/files/3_11_2b16383f-c3a3-40c9-95b3-b01b6cdf95d3_400x.png?v=1740487767',
      description: "Elegant ivory chikankari anarkali set"
    },
    {
      id: 8,
      name: "Rani Pink Bandhani Lehenga",
      category: "Saree",
      price: "₹92,900",
      image: "https://www.torani.in/cdn/shop/files/5_c63fa090-735b-44d8-98b2-c952c0452dbc_400x.png?v=1750331562",
      description: "Bandhani printed rani-pink lehenga"
    },
    {
      id: 9,
      name: "Blue Silk Draped Saree",
      category: "Saree",
      price: "₹67,000",
      image: "https://www.torani.in/cdn/shop/files/1_1_729b647c-30a6-40f9-8c72-66f22626ce46_400x.jpg?v=1753868692",
      description: "Midnight blue pre-draped party saree"
    },
    {
      id: 10,
      name: "Gota Patti Sharara Set",
      category: "Saree",
      price: "₹78,000",
      image: "https://www.torani.in/cdn/shop/files/1_3_400x.jpg?v=1753960571",
      description: "Gota patti detailed yellow sharara set"
    },
    {
      id: 11,
      name: "Traditional Red Bridal Lehenga",
      category: "Saree",
      price: "₹2,10,000",
      image: "https://www.torani.in/cdn/shop/files/22_cca6a1be-e0c9-440d-a761-7d2c2f9c8d82_400x.png?v=1748677131",
      description: "Rich red bridal lehenga"
    },
    {
      id: 12,
      name: "Purple Organza Saree",
      category: "Saree",
      price: "₹48,000",
      image: "https://www.torani.in/cdn/shop/files/1_600x_97eb80ca-6502-44b4-9af0-3e11770c2a2f_400x.webp?v=1748771331",
      description: "Soft purple organza saree with blouse"
    },
    {
      id: 13,
      name: "Mustard Yellow Lehenga",
      category: "Saree",
      price: "₹88,500",
      image: "https://www.torani.in/cdn/shop/files/38_4161cd1b-ffeb-42ff-a8d7-c2a1d6661cb7_400x.png?v=1750222706",
      description: "Festive mustard yellow lehenga"
    },
    {
      id: 14,
      name: "Pastel Pink Embroidered Saree",
      category: "Saree",
      price: "₹56,500",
      image: "https://www.torani.in/cdn/shop/files/4_792b3da1-f1a0-4447-b856-45733c779036_400x.png?v=1743147536",
      description: "Net embroidered pastel saree"
    },
    {
      id: 15,
      name: "Teal Patola Jacket Set",
      category: "Saree",
      price: "₹72,000",
      image: "https://www.torani.in/cdn/shop/files/6_6f8d93fe-6086-4e91-a7ee-61d6bd0bd32f_400x.png?v=1743146967",
      description: "Patola print teal jacket with lehenga"
    },
    {
      id: 16,
      name: "Grey Layered Sharara",
      category: "Saree",
      price: "₹91,000",
      image: "https://www.torani.in/cdn/shop/files/14_c3927ec6-e12c-43bd-bb20-bab07ca278da_400x.png?v=1742796057",
      description: "Grey layered sharara with cape"
    },
    {
      id: 17,
      name: "Ivory Mirrorwork Lehenga",
      category: "Saree",
      price: "₹1,10,000",
      image: "https://www.torani.in/cdn/shop/files/6_600x_e5b50630-4b10-443f-8ba7-cb3cfb54bf25_400x.webp?v=1748771849",
      description: "Mirror work ivory lehenga"
    },
    {
      id: 18,
      name: "Ivory Silk Floral Saree",
      category: "Saree",
      price: "₹64,000",
      image: "https://www.torani.in/cdn/shop/files/10_f09d0b63-721d-4f9b-b857-9774e422e1bc_400x.png?v=1742798303",
      description: "Ivory printed floral silk saree"
    },
    {
      id: 19,
      name: "Lilac Georgette Saree",
      category: "Saree",
      price: "₹39,000",
      image: "https://www.torani.in/cdn/shop/files/16_74fa1d51-bfa9-47db-bec6-1c92b953a7ea_400x.png?v=1742550930",
      description: "Lilac georgette flowy saree"
    },
    {
      id: 20,
      name: "Powder Blue Organza Lehenga",
      category: "Saree",
      price: "₹95,000",
      image: "https://www.torani.in/cdn/shop/files/9_58aacb06-240a-46da-a657-5ca07570bd62_400x.png?v=1742553497",
      description: "Powder blue organza lehenga"
    },
    {
      id: 21,
      name: "Bottle Green Cape Set",
      category: "Saree",
      price: "₹77,000",
      image: "https://www.torani.in/cdn/shop/files/1_0012_watermark-torani-fin_-copy-20_400x.png?v=1750746807",
      description: "Bottle green embroidered cape set"
    },
    {
      id: 22,
      name: "Orange Raw Silk Lehenga",
      category: "Saree",
      price: "₹82,000",
      image: "https://www.torani.in/cdn/shop/files/6_36fe0427-f2f9-4e29-a02c-e128237fa84e_400x.png?v=1753511855",
      description: "Rust orange raw silk lehenga"
    },
    {
      id: 23,
      name: "Turquoise Bandhej Saree",
      category: "Saree",
      price: "₹49,000",
      image: "https://www.torani.in/cdn/shop/files/14_1_2c63e26d-a4bc-4a5b-ba07-2687ca904574_400x.png?v=1747141524",
      description: "Turquoise bandhej hand dyed saree"
    },
    {
      id: 24,
      name: "Burgundy Velvet Lehenga",
      category: "Saree",
      price: "₹1,30,000",
      image: "https://www.torani.in/cdn/shop/files/5_3_28df0b02-e895-4bd2-a4a2-4834b0f4239b_400x.png?v=1746521977",
      description: "Heavy embroidered burgundy velvet lehenga"
    }
  ];


  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(product => product.category === activeCategory);

  return (
    <section id="products" className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[100%]">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h1 className="md:text-5xl lg:text-5xl xl:text-6xl font-semibold italic font-bold text-gray-900 mb-4">
            Our Premium Collection
          </h1>
          <p className="text-xl text-amber-600 italic max-w-3xl mx-auto">
            Discover our artisanal syrups crafted with the finest ingredients to elevate every sip
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold font-medium transition-all duration-300 ${activeCategory === category
                ? 'bg-amber-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-amber-100 hover:text-amber-700'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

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

        <div
          className={`grid gap-4 sm:gap-6 lg:gap-8 md:gap-12 xl:gap-16 ${isGridView
            ? 'grid-cols-2 lg:grid-cols-3 md:grid-cols-3 xl:grid-cols-4' // GRID ALWAYS
            : 'grid-cols-1'
            }`}
        >
          {filteredProducts.slice(0, visibleCount).map((product) => (
            <div
              key={product.id}
              className={`group bg-white overflow-hidden rounded-md transition-all duration-300 flex flex-col ${isGridView
                ? 'w-full min-w-[50px] max-w-full min-h-[50px]'
                : 'w-full max-w-[780px] mx-auto min-h-[50px]'
                }`}
            >
              {/* Image + Content Wrapper */}
              <div className="flex flex-col">
                {/* Image */}
                <div className="h-auto bg-red-100 ">
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`object-contain object-center transition-all duration-300 ${isGridView
                      ? 'w-full h-auto max-h-[550px]'
                      : 'w-screen h-[100%]'
                      }`}
                  />
                </div>
                {/* Content below image */}
                <div className="p-2 sm:p-3 text-center">
                  <p className="uppercase tracking-wide text-[13px] font-medium text-gray-800 leading-tight">
                    {product.name}
                  </p>
                  <p className="mt-1 text-[14px] font-semibold tracking-wide">
                    {product.price}
                  </p>
                </div>

              </div>
            </div>

          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          {visibleCount < products.length && (
            <button onClick={() => setVisibleCount(prev => prev + 12)} className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 rounded-full font-semibold transition-colors duration-300 transform hover:scale-105">
              View More
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Products;