import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-amber-600 via-orange-600 to-red-600">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-8 lg:mb-12">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="h-10 w-10 text-white" />
            </div>
            
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
              Stay in the Loop
            </h2>
            
            <p className="text-xl text-amber-100 max-w-2xl mx-auto">
              Be the first to know about new flavors, exclusive recipes, and special offers. Join our community of flavor enthusiasts!
            </p>
          </div>

          {/* Newsletter Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-8">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-6 py-4 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-white text-amber-600 hover:bg-gray-100 px-6 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
              >
                <Send className="h-5 w-5" />
                Subscribe
              </button>
            </div>
          </form>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-2xl font-bold text-white mb-2">🎁</div>
              <h3 className="font-semibold text-white mb-2">Exclusive Offers</h3>
              <p className="text-amber-100 text-sm">Get special discounts and early access to sales</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-2xl font-bold text-white mb-2">🧪</div>
              <h3 className="font-semibold text-white mb-2">New Flavors First</h3>
              <p className="text-amber-100 text-sm">Try new syrups before they hit the market</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-2xl font-bold text-white mb-2">📚</div>
              <h3 className="font-semibold text-white mb-2">Recipe Collection</h3>
              <p className="text-amber-100 text-sm">Access to exclusive recipes and brewing tips</p>
            </div>
          </div>

          {/* Privacy Note */}
          <p className="text-amber-200 text-sm mt-8">
            We respect your privacy. Unsubscribe at any time. No spam, just great content.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;