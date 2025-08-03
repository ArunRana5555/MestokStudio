import React from 'react';
import { Award, Users, Leaf, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
              Crafting Flavors Since 1925
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              For nearly a century, we've been perfecting the art of flavor creation. What started as a small family business in San Francisco has grown into a global brand trusted by coffee shops, restaurants, and home enthusiasts worldwide.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Our commitment to quality ingredients, innovative recipes, and sustainable practices has made us the preferred choice for those who demand excellence in every drop.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Premium Quality</h3>
                  <p className="text-sm text-gray-600">Only the finest ingredients make it into our products</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Leaf className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Sustainable</h3>
                  <p className="text-sm text-gray-600">Committed to environmental responsibility</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Family Owned</h3>
                  <p className="text-sm text-gray-600">Four generations of flavor expertise</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Made with Love</h3>
                  <p className="text-sm text-gray-600">Every bottle crafted with passion and care</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/894156/pexels-photo-894156.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
                alt="Artisan crafting syrups"
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/30 to-transparent"></div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600 mb-1">98%</div>
                <div className="text-sm text-gray-600">Customer Satisfaction</div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600 mb-1">150+</div>
                <div className="text-sm text-gray-600">Unique Flavors</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;