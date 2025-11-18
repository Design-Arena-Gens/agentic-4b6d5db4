'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Menu, X, ChevronRight, Star, Truck, Shield, Leaf } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

  const products = [
    {
      id: 1,
      name: "Essential Crew Neck",
      price: 45,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop",
      colors: ["Black", "White", "Navy", "Gray"],
      rating: 4.8,
      reviews: 2847
    },
    {
      id: 2,
      name: "Premium V-Neck",
      price: 48,
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&h=800&fit=crop",
      colors: ["White", "Charcoal", "Olive"],
      rating: 4.9,
      reviews: 1923
    },
    {
      id: 3,
      name: "Performance Tee",
      price: 52,
      image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&h=800&fit=crop",
      colors: ["Black", "Navy", "Slate"],
      rating: 4.7,
      reviews: 3012
    },
    {
      id: 4,
      name: "Classic Pocket Tee",
      price: 46,
      image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&h=800&fit=crop",
      colors: ["White", "Sand", "Forest"],
      rating: 4.8,
      reviews: 1567
    }
  ];

  const features = [
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Sustainable Materials",
      description: "100% organic cotton and recycled fabrics"
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Free Shipping",
      description: "Free returns & exchanges on all orders"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Lifetime Guarantee",
      description: "We stand behind our quality forever"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "5-Star Rated",
      description: "Trusted by 100,000+ customers"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="text-2xl font-bold tracking-tight"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              ThreadCraft
            </motion.div>

            <div className="hidden md:flex space-x-8">
              <a href="#shop" className="text-gray-700 hover:text-black transition">Shop</a>
              <a href="#about" className="text-gray-700 hover:text-black transition">About</a>
              <a href="#sustainability" className="text-gray-700 hover:text-black transition">Sustainability</a>
              <a href="#reviews" className="text-gray-700 hover:text-black transition">Reviews</a>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-full transition">
                <ShoppingCart className="w-5 h-5" />
              </button>
              <button
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white border-t"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="px-4 py-4 space-y-3">
              <a href="#shop" className="block text-gray-700 hover:text-black">Shop</a>
              <a href="#about" className="block text-gray-700 hover:text-black">About</a>
              <a href="#sustainability" className="block text-gray-700 hover:text-black">Sustainability</a>
              <a href="#reviews" className="block text-gray-700 hover:text-black">Reviews</a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                The Perfect Tee<br />
                <span className="text-gray-600">Crafted to Last</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Premium quality meets sustainable fashion. Discover t-shirts that fit perfectly, feel incredible, and last forever.
              </p>
              <div className="flex space-x-4">
                <button className="px-8 py-4 bg-black text-white rounded-full hover:bg-gray-800 transition flex items-center space-x-2">
                  <span>Shop Now</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button className="px-8 py-4 border-2 border-black rounded-full hover:bg-gray-50 transition">
                  Learn More
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[500px] rounded-3xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=1200&h=1000&fit=crop"
                alt="Hero"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex p-4 bg-white rounded-full mb-4 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="shop" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Our Collection</h2>
            <p className="text-xl text-gray-600">Timeless designs, exceptional quality</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onMouseEnter={() => setSelectedProduct(product.id)}
                onMouseLeave={() => setSelectedProduct(null)}
              >
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${selectedProduct === product.id ? 'opacity-100' : 'opacity-0'}`}>
                    <button className="px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-100 transition">
                      Quick Add
                    </button>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 text-sm font-medium">{product.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">${product.price}</span>
                  <div className="flex space-x-1">
                    {product.colors.map((color, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border-2 border-gray-200"
                        style={{
                          backgroundColor: color.toLowerCase() === 'white' ? '#fff' :
                                         color.toLowerCase() === 'black' ? '#000' :
                                         color.toLowerCase() === 'navy' ? '#001f3f' :
                                         color.toLowerCase() === 'gray' ? '#808080' :
                                         color.toLowerCase() === 'charcoal' ? '#36454f' :
                                         color.toLowerCase() === 'olive' ? '#808000' :
                                         color.toLowerCase() === 'slate' ? '#708090' :
                                         color.toLowerCase() === 'sand' ? '#c2b280' :
                                         color.toLowerCase() === 'forest' ? '#228b22' : '#ccc'
                        }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Radical Transparency</h2>
              <p className="text-lg text-gray-600 mb-6">
                We believe you have a right to know the true cost and impact of what you buy. That's why we share our entire supply chain, from fabric mills to factories.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our t-shirts are made with premium materials, fair labor practices, and zero markups. Just honest pricing for exceptional quality.
              </p>
              <button className="px-8 py-4 border-2 border-black rounded-full hover:bg-black hover:text-white transition">
                See Our Process
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-3xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1200&h=800&fit=crop"
                alt="Sustainable production"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section id="sustainability" className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Built to Last, Made to Care</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              Every ThreadCraft tee is crafted from 100% organic cotton or recycled materials, produced in ethical factories, and designed to reduce waste.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              { stat: "100%", label: "Organic & Recycled Materials" },
              { stat: "Carbon Neutral", label: "Shipping & Production" },
              { stat: "Fair Trade", label: "Certified Factories" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-gray-50 rounded-2xl"
              >
                <div className="text-4xl font-bold mb-2">{item.stat}</div>
                <div className="text-gray-600">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            What Our Customers Say
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Alex M.", review: "Best t-shirt I've ever owned. The fit is perfect and it still looks new after 50+ washes.", rating: 5 },
              { name: "Sarah K.", review: "Finally found a brand that combines quality with ethics. Worth every penny.", rating: 5 },
              { name: "Michael R.", review: "Incredibly soft and breathable. These have become my go-to tees for everything.", rating: 5 }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-white rounded-2xl"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.review}"</p>
                <p className="font-semibold">— {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Experience the Difference
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join 100,000+ customers who've upgraded their wardrobe
            </p>
            <button className="px-10 py-5 bg-black text-white rounded-full text-lg hover:bg-gray-800 transition inline-flex items-center space-x-2">
              <span>Shop the Collection</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">ThreadCraft</h3>
              <p className="text-gray-400">Premium t-shirts for the modern wardrobe</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Men's Collection</a></li>
                <li><a href="#" className="hover:text-white transition">Women's Collection</a></li>
                <li><a href="#" className="hover:text-white transition">Best Sellers</a></li>
                <li><a href="#" className="hover:text-white transition">New Arrivals</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Sustainability</a></li>
                <li><a href="#" className="hover:text-white transition">Factories</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-white transition">Size Guide</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ThreadCraft. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
