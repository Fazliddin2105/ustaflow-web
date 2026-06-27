import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Star, MapPin, Clock } from 'lucide-react'
import { useThemeStore, useAppStore } from '../store'

const ServicesPage = () => {
  const { isDark } = useThemeStore()
  const { setCurrentPage } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const services = [
    {
      id: 1,
      name: 'Uy Tozalash',
      icon: '🧹',
      category: 'cleaning',
      price: '150,000',
      rating: 4.8,
      reviews: 523,
      description: 'Professional uy tozalash xizmati',
      available: true
    },
    {
      id: 2,
      name: 'Elektr Ta\'mirlash',
      icon: '⚡',
      category: 'repair',
      price: '280,000',
      rating: 4.9,
      reviews: 412,
      description: 'Barcha elektr muammolarini yechish',
      available: true
    },
    {
      id: 3,
      name: 'Suvning Ta\'mirlash',
      icon: '🔧',
      category: 'repair',
      price: '200,000',
      rating: 4.7,
      reviews: 289,
      description: 'Panjarani, quvurvoni va boshqa ta\'mirlash',
      available: true
    },
    {
      id: 4,
      name: 'Bo\'yash Ishi',
      icon: '🎨',
      category: 'painting',
      price: '350,000',
      rating: 4.8,
      reviews: 156,
      description: 'Duvoreklarni va shunga o\'xshashlarni bo\'yash',
      available: true
    },
    {
      id: 5,
      name: 'Panjara Ta\'mirlash',
      icon: '🪟',
      category: 'repair',
      price: '120,000',
      rating: 4.6,
      reviews: 89,
      description: 'Panjara va shishalari ta\'mirlash',
      available: true
    },
    {
      id: 6,
      name: 'Foyni Bezatish',
      icon: '🛋️',
      category: 'decoration',
      price: '400,000',
      rating: 4.9,
      reviews: 267,
      description: 'Professional interior bezatish',
      available: true
    },
    {
      id: 7,
      name: 'Gaz Jihozi Xizmat',
      icon: '🔥',
      category: 'maintenance',
      price: '100,000',
      rating: 4.7,
      reviews: 134,
      description: 'Gaz jihozining xizmat ko\'rikni',
      available: true
    },
    {
      id: 8,
      name: 'Konditsioner O\'rnatish',
      icon: '❄️',
      category: 'installation',
      price: '600,000',
      rating: 4.8,
      reviews: 201,
      description: 'Konditsioner o\'rnatish va ta\'mirlash',
      available: true
    }
  ]

  const categories = [
    { id: 'all', name: 'Barchasi', icon: '📋' },
    { id: 'cleaning', name: 'Tozalash', icon: '🧹' },
    { id: 'repair', name: 'Ta\'mirlash', icon: '🔧' },
    { id: 'painting', name: 'Bo\'yash', icon: '🎨' },
    { id: 'decoration', name: 'Bezatish', icon: '🛋️' },
    { id: 'maintenance', name: 'Xizmat Qo\'riksi', icon: '🔧' },
    { id: 'installation', name: 'O\'rnatish', icon: '⚙️' }
  ]

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Xizmatlar Katalogi
        </h1>
        <p className={isDark ? 'text-gray-400' : 'text-slate-800'}>
          {filteredServices.length} ta xizmat mavjud
        </p>
      </motion.div>

      {/* Search */}
      <motion.div
        variants={itemVariants}
        className={`rounded-xl backdrop-blur-md border p-6 ${
          isDark
            ? 'bg-white/5 border-white/10'
            : 'bg-white border-slate-300'
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/10 border border-white/10">
          <Search size={20} className={isDark ? 'text-gray-400' : 'text-slate-700'} />
          <input
            type="text"
            placeholder="Xizmatni qidiring..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`bg-transparent outline-none w-full ${
              isDark
                ? 'text-white placeholder-gray-400'
                : 'text-gray-900 placeholder-gray-500'
            }`}
          />
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        variants={itemVariants}
        className="flex gap-3 overflow-x-auto pb-4"
      >
        {categories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedCategory(category.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              selectedCategory === category.id
                ? isDark
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-600 text-white'
                : isDark
                ? 'bg-white/10 text-gray-300 hover:bg-white/20'
                : 'bg-gray-200 text-slate-900 hover:bg-gray-300'
            }`}
          >
            <span>{category.icon}</span>
            {category.name}
          </motion.button>
        ))}
      </motion.div>

      {/* Services Grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredServices.map((service) => (
          <motion.div
            key={service.id}
            whileHover={{ y: -8 }}
            className={`rounded-xl backdrop-blur-md border overflow-hidden transition-all cursor-pointer ${
              isDark
                ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                : 'bg-white border-slate-300 hover:bg-white hover:border-gray-300'
            }`}
          >
            {/* Service Icon */}
            <div className="h-40 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-7xl">
              {service.icon}
            </div>

            {/* Service Info */}
            <div className="p-6">
              <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                {service.name}
              </h3>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-800'} mb-4`}>
                {service.description}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(service.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}
                    />
                  ))}
                </div>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
                  {service.rating} ({service.reviews})
                </p>
              </div>

              {/* Price & Button */}
              <div className="flex items-center justify-between">
                <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {service.price}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentPage('new-order')}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all"
                >
                  Buyurtma
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* No Results */}
      {filteredServices.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`text-center py-12 rounded-xl ${
            isDark
              ? 'bg-white/5 border border-white/10'
              : 'bg-white border border-slate-300'
          }`}
        >
          <p className={`text-lg font-semibold ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
            Hech qanday xizmat topilmadi
          </p>
          <p className={`text-sm mt-2 ${isDark ? 'text-slate-700' : 'text-slate-700'}`}>
            Boshqa qidiruv shartlarini sinab ko\'ring
          </p>
        </motion.div>
      )}
    </motion.div>
  )
}

export default ServicesPage
