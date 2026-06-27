import React from 'react';
import { motion } from 'framer-motion';

export const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen w-full overflow-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full glass border-b border-neon-blue/20 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="text-3xl">🚀</div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-green bg-clip-text text-transparent">
              UstaFlow
            </h1>
          </div>
          <button
            onClick={onGetStarted}
            className="px-6 py-2 bg-gradient-to-r from-neon-blue to-neon-green text-dark-900 font-semibold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-smooth"
          >
            Boshlash
          </button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-neon-blue via-neon-green to-neon-purple bg-clip-text text-transparent">
              Servis bizneslar uchun <br /> aqlli boshqaruv tizimi
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Buyurtmalar, mijozlar va jarayonlarni bitta joyda boshqaring
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-green text-dark-900 text-lg font-bold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-smooth"
          >
            Boshlash
          </motion.button>
        </motion.div>

        {/* Floating Cards */}
        <div className="max-w-5xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '📦', title: 'Buyurtmalarni boshqaring', desc: 'Hamma buyurtmani bitta joyda kuzatib boring' },
            { icon: '👷', title: 'Ustalarni topshiring', desc: 'Eng yaxshi ustalarni avtomatik tanlang' },
            { icon: '📊', title: 'Tahlil qiling', desc: 'Daromad va kam\'iyotni real vaqtda ko\'ring' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-xl border border-neon-blue/20 hover:border-neon-blue/50 text-center transition-smooth"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 px-4 bg-dark-900/50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-center mb-12">Qaysi muammolarni hal qilamiz?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { emoji: '😰', title: 'Buyurtmalar yo\'qoladi', desc: 'Buyurtmalar shtat ka\'dariga yozilmay qoladi' },
              { emoji: '⏰', title: 'Kech javob', desc: 'Mijozlarga qo\'ng\'iroq qilish vaqti ko\'p ketadi' },
              { emoji: '🤷', title: 'Boshqaruvning yo\'qligi', desc: 'Ishlarning holatini bilish qiyin' },
              { emoji: '💸', title: 'Pul bilan muammolar', desc: 'Qaysi pul to\'landi, qaysi yo\'q - bilmaysiz' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 glass rounded-xl border border-neon-blue/20"
              >
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-bold text-center mb-12">UstaFlow yechim taqdim qiladi</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { emoji: '✅', title: 'Hamma bir joyda', desc: 'Barcha buyurtma, usta va amalga oshirish bitta dasturda' },
              { emoji: '⚡', title: 'Real vaqtda yangilanish', desc: 'Har qadamda buyurtmaning holatini bilings' },
              { emoji: '🤖', title: 'Avtomatik boshqaruv', desc: 'AI xira ustalarni topshiradi, siz ham shunchaki tasdiqlaysiz' },
              { emoji: '📈', title: 'Batafsil tahlil', desc: 'Daromad, usta reytingi, mijoz nomlari - hamma statistika' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 glass rounded-xl border border-neon-green/20 hover:border-neon-green/50 transition-smooth"
              >
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center glass p-12 rounded-2xl border border-neon-blue/30"
        >
          <h2 className="text-3xl font-bold mb-4">Bugun boshlang!</h2>
          <p className="text-gray-400 mb-8">
            UstaFlow bilan o'z biznesingizni keyingi darajaga o'tkazing. Bepul boshqarish, cheksiz imkoniyatlar.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-green text-dark-900 text-lg font-bold rounded-lg hover:shadow-lg hover:shadow-neon-blue/50 transition-smooth"
          >
            Boshlash
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
};
