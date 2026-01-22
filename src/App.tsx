import { useState, useMemo } from 'react'
import './App.css'
import { Search, Menu, X, Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin, Zap, Droplets, Coffee, GlassWater, Cherry, Leaf, ShieldCheck, Sparkles, Truck } from 'lucide-react'

const products = [
  { id: 1, name: 'Hillion Classic Cola', category: 'soda', description: 'Our signature cola with a perfect blend of sweetness and fizz. The classic taste that never gets old.', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=300&fit=crop', badge: 'popular' },
  { id: 2, name: 'Hillion Orange Fizz', category: 'soda', description: 'Refreshing orange soda with real citrus flavor. Bursting with tangy goodness.', image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400&h=300&fit=crop', badge: 'new' },
  { id: 3, name: 'Hillion Lemon Lime', category: 'soda', description: 'Crisp and refreshing lemon-lime soda. Perfect for any occasion.', image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&h=300&fit=crop', badge: null },
  { id: 4, name: 'Hillion Grape Burst', category: 'soda', description: 'Sweet grape soda with an explosion of fruity flavor. A fan favorite.', image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400&h=300&fit=crop', badge: null },
  { id: 5, name: 'Hillion Fresh Orange', category: 'juices', description: '100% pure orange juice squeezed from fresh oranges. Natural vitamin C boost.', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop', badge: 'popular' },
  { id: 6, name: 'Hillion Apple Delight', category: 'juices', description: 'Crisp apple juice made from handpicked apples. Naturally sweet and refreshing.', image: 'https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=400&h=300&fit=crop', badge: null },
  { id: 7, name: 'Hillion Mixed Fruit', category: 'juices', description: 'A delicious blend of tropical fruits. Exotic taste in every sip.', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop', badge: 'new' },
  { id: 8, name: 'Hillion Mango Magic', category: 'juices', description: 'Rich and creamy mango juice. The king of fruits in a bottle.', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=300&fit=crop', badge: null },
  { id: 9, name: 'Hillion Power Boost', category: 'energy', description: 'High-energy drink to power through your day. Maximum energy, maximum performance.', image: 'https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400&h=300&fit=crop', badge: 'popular' },
  { id: 10, name: 'Hillion Thunder Strike', category: 'energy', description: 'Intense energy drink for extreme performance. Unleash your potential.', image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=400&h=300&fit=crop', badge: 'new' },
  { id: 11, name: 'Hillion Electro Rush', category: 'energy', description: 'Electrolyte-packed energy drink. Stay charged and hydrated.', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop', badge: null },
  { id: 12, name: 'Hillion Pure Spring', category: 'water', description: 'Crystal clear spring water from natural sources. Pure hydration.', image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop', badge: 'popular' },
  { id: 13, name: 'Hillion Sparkling Water', category: 'water', description: 'Refreshing sparkling water with fine bubbles. Zero calories, maximum refreshment.', image: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400&h=300&fit=crop', badge: null },
  { id: 14, name: 'Hillion Mineral Plus', category: 'water', description: 'Mineral-enriched water for enhanced hydration. Essential minerals in every drop.', image: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?w=400&h=300&fit=crop', badge: 'new' },
  { id: 15, name: 'Hillion Berry Blast', category: 'smoothies', description: 'Mixed berry smoothie packed with antioxidants. Deliciously healthy.', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=300&fit=crop', badge: 'popular' },
  { id: 16, name: 'Hillion Tropical Paradise', category: 'smoothies', description: 'Tropical fruit smoothie with coconut. A vacation in every sip.', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop', badge: null },
  { id: 17, name: 'Hillion Green Detox', category: 'smoothies', description: 'Green vegetable smoothie for detox and wellness. Clean and refreshing.', image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop', badge: 'new' },
  { id: 18, name: 'Hillion Classic Iced Tea', category: 'icedtea', description: 'Traditional iced tea with a hint of lemon. Cool and refreshing.', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop', badge: 'popular' },
  { id: 19, name: 'Hillion Peach Iced Tea', category: 'icedtea', description: 'Sweet peach-flavored iced tea. Summer in a bottle.', image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=400&h=300&fit=crop', badge: null },
  { id: 20, name: 'Hillion Green Tea Ice', category: 'icedtea', description: 'Healthy green tea served cold. Antioxidants meet refreshment.', image: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=400&h=300&fit=crop', badge: 'new' },
]

const categories = [
  { id: 'soda', name: 'Soda', description: 'Classic fizzy refreshments with bold flavors', icon: Coffee },
  { id: 'juices', name: 'Juices', description: 'Fresh and natural fruit juices', icon: Cherry },
  { id: 'energy', name: 'Energy Drinks', description: 'Power up with our energy boosters', icon: Zap },
  { id: 'water', name: 'Water', description: 'Pure hydration for everyday', icon: Droplets },
  { id: 'smoothies', name: 'Smoothies', description: 'Blended fruit goodness', icon: GlassWater },
  { id: 'icedtea', name: 'Iced Tea', description: 'Refreshing tea beverages', icon: Leaf },
]

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  const filteredProducts = useMemo(() => {
    let filtered = products
    
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category === activeCategory)
    }
    
    if (sortBy === 'name-asc') {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'name-desc') {
      filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name))
    } else if (sortBy === 'newest') {
      filtered = [...filtered].filter(p => p.badge === 'new').concat([...filtered].filter(p => p.badge !== 'new'))
    } else if (sortBy === 'popular') {
      filtered = [...filtered].filter(p => p.badge === 'popular').concat([...filtered].filter(p => p.badge !== 'popular'))
    }
    
    return filtered
  }, [searchQuery, activeCategory, sortBy])

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    setMobileMenuOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold tracking-widest">HILLION</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {['home', 'categories', 'products', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize text-sm font-medium transition-colors ${
                    activeSection === item 
                      ? 'text-teal-400 border-b-2 border-teal-400 pb-1' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700">
            <div className="px-4 py-2 space-y-1">
              {['home', 'categories', 'products', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`block w-full text-left px-3 py-2 rounded-md capitalize ${
                    activeSection === item 
                      ? 'bg-teal-500/20 text-teal-400' 
                      : 'text-gray-300 hover:bg-slate-700'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        
        {/* Glowing orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-teal-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-40 w-32 h-32 bg-yellow-500/30 rounded-full blur-2xl" />
        
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 uppercase" style={{ fontFamily: 'Impact, sans-serif' }}>
            Chill. Sip. Repeat.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Soda, Juices, and everyday cool drinks — crafted for max refreshment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('products')}
              className="px-8 py-3 bg-amber-600 hover:bg-amber-700 rounded-full text-white font-medium transition-colors"
            >
              Browse Products
            </button>
            <button 
              onClick={() => scrollToSection('categories')}
              className="px-8 py-3 border border-teal-400 text-teal-400 hover:bg-teal-400/10 rounded-full font-medium transition-colors"
            >
              View Categories
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 bg-slate-50 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black uppercase tracking-tight mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
              Our Categories
            </h2>
            <p className="text-gray-600">Explore our refreshing range of beverages and cool drinks</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {categories.map((category) => {
              const IconComponent = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.id)
                    scrollToSection('products')
                  }}
                  className="group p-6 bg-white rounded-2xl border-2 border-transparent hover:border-teal-400 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-900 uppercase text-sm tracking-wide mb-2">{category.name}</h3>
                  <p className="text-gray-500 text-sm">{category.description}</p>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-slate-100 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black uppercase tracking-tight mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
              Our Products
            </h2>
            <p className="text-gray-600">Discover our complete range of refreshing products</p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8 space-y-4">
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all"
              />
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === 'all' 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-white text-slate-700 hover:bg-slate-200'
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat.id 
                      ? 'bg-slate-900 text-white' 
                      : 'bg-white text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="ml-4 px-4 py-2 rounded-lg border border-gray-300 bg-white text-slate-700 text-sm focus:border-teal-400 outline-none"
              >
                <option value="default">Sort by</option>
                <option value="name-asc">Name A-Z</option>
                <option value="name-desc">Name Z-A</option>
                <option value="newest">Newest</option>
                <option value="popular">Popular</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = 'https://placehold.co/400x300/png?text=Hillion'
                    }}
                  />
                  {product.badge && (
                    <span className={`absolute top-3 left-3 px-3 py-1 rounded-md text-xs font-bold uppercase ${
                      product.badge === 'popular' 
                        ? 'bg-orange-500 text-white' 
                        : 'bg-teal-500 text-white'
                    }`}>
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-slate-900 uppercase text-sm tracking-wide mb-2" style={{ fontFamily: 'Impact, sans-serif' }}>
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <button className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black uppercase tracking-tight mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
              About Hillion
            </h2>
            <p className="text-gray-400">Refreshing moments, one sip at a time</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-4 uppercase" style={{ fontFamily: 'Impact, sans-serif' }}>Our Story</h3>
              <p className="text-gray-300 mb-4">
                Founded by Jacobe with a passion for creating the most refreshing beverages, Hillion has grown from a small local brand in Kerala to a trusted name in cool drinks. We believe that every sip should be an experience — refreshing, delicious, and unforgettable.
              </p>
              <p className="text-gray-300">
                Our commitment to quality ingredients and innovative flavors sets us apart. From our classic sodas to our fresh fruit juices, every product is crafted with care to deliver maximum refreshment.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 uppercase" style={{ fontFamily: 'Impact, sans-serif' }}>Our Values</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-teal-400 rounded-full mt-2" />
                  <span className="text-gray-300"><strong className="text-white">Quality First:</strong> We use only the finest ingredients to ensure every drink is perfect.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-teal-400 rounded-full mt-2" />
                  <span className="text-gray-300"><strong className="text-white">Freshness Matters:</strong> Rigorous quality control at every step of production.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-teal-400 rounded-full mt-2" />
                  <span className="text-gray-300"><strong className="text-white">Taste & Innovation:</strong> Constantly exploring new flavors and recipes.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: 'Quality Ingredients', description: 'Premium ingredients sourced from trusted suppliers worldwide' },
              { icon: Sparkles, title: 'Cool Flavors', description: 'Innovative tastes that refresh and delight' },
              { icon: Truck, title: 'Fast Distribution', description: 'Efficient delivery network ensuring freshness to your doorstep' },
            ].map((feature, index) => (
              <div key={index} className="text-center p-8 bg-slate-800 rounded-2xl">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-bold uppercase tracking-wide mb-2">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black uppercase tracking-tight mb-4" style={{ fontFamily: 'Impact, sans-serif' }}>
              Get In Touch
            </h2>
            <p className="text-gray-400">Have questions? We'd love to hear from you</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-slate-900 p-8 rounded-2xl">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all text-white placeholder-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all text-white placeholder-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Your message..."
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20 outline-none transition-all text-white placeholder-gray-500 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-medium transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wide mb-1">Address</h4>
                  <p className="text-gray-400">Elanjikkal, Kovvapuram, Kannur, 670307 Kerala, India</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wide mb-1">Phone</h4>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wide mb-1">Email</h4>
                  <p className="text-gray-400">hello@hillion.com</p>
                </div>
              </div>

              <a
                href="https://wa.me/15551234567?text=Hi%20Hillion!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 hover:bg-green-600 rounded-lg font-medium transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold tracking-widest mb-4">HILLION</h3>
              <p className="text-gray-400 text-sm">
                Refreshing moments, one sip at a time. Premium cool drinks crafted for maximum refreshment. Owner: Jacobe
              </p>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-wide mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['Home', 'Categories', 'Products', 'About', 'Contact'].map((link) => (
                  <li key={link}>
                    <button 
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="text-gray-400 hover:text-teal-400 text-sm transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-wide mb-4">Categories</h4>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button 
                      onClick={() => {
                        setActiveCategory(cat.id)
                        scrollToSection('products')
                      }}
                      className="text-gray-400 hover:text-teal-400 text-sm transition-colors"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-wide mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {[
                  { icon: Facebook, label: 'Facebook' },
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Twitter, label: 'Twitter' },
                  { icon: Youtube, label: 'YouTube' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    className="w-10 h-10 bg-slate-800 hover:bg-teal-500 rounded-full flex items-center justify-center transition-colors"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-gray-500 text-sm">&copy; 2024 Hillion. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
