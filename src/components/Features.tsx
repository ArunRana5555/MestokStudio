import React from 'react';
import { Droplets, Shield, Truck, Clock } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Droplets,
      title: 'Pure Ingredients',
      description: 'Made with premium, natural ingredients sourced from around the world for authentic flavors.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Shield,
      title: 'Quality Guaranteed',
      description: 'Every bottle undergoes rigorous testing to ensure consistent quality and taste perfection.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      description: 'Free shipping on orders over $50. Get your favorite flavors delivered quickly and safely.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Our dedicated customer service team is here to help you with any questions or concerns.',
      color: 'bg-amber-100 text-amber-600'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Torani?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to delivering exceptional quality and service with every order
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 lg:mt-20 bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl lg:text-4xl font-bold text-white mb-4">
            Ready to Elevate Your Beverages?
          </h3>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Torani for their flavor needs
          </p>
          <button className="bg-white text-amber-600 hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition-colors duration-300 transform hover:scale-105">
            Start Shopping Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;