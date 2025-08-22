'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

// صور تجريبية – استبدلها لاحقًا
import website1 from './images/web1.jpg';
import website2 from './images/web2.jpg';
import social1 from './images/social1.jpg';
import social2 from './images/social2.jpg';
import account1 from './images/account1.jpg';
import account2 from './images/account2.jpg';

const tabs = {
  'مواقع إلكترونية': [website1, website2],
  'تصاميم سوشيال ميديا': [social1, social2],
  'حسابات سوشيال ميديا': [account1, account2],
};

const Works = () => {
  const [selectedTab, setSelectedTab] = useState('مواقع إلكترونية');
  const [selectedImage, setSelectedImage] = useState(null); // صورة مفتوحة في المودال

  return (
    <section id="works" className="py-20 bg-black text-white text-center font-cairo">
      <h2 className="text-4xl font-bold mb-8">أعمالنا</h2>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {Object.keys(tabs).map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`px-5 py-2 border rounded-full transition-all duration-300 ${
              selectedTab === tab ? 'bg-orange-500 text-white' : 'border-gray-600 text-gray-300 hover:bg-gray-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6"
        >
          {tabs[selectedTab].map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="overflow-hidden rounded-lg shadow-md bg-white/5 p-2"
            >
              <Image
                src={img}
                alt={`work-${i}`}
                className="object-cover w-full h-60 rounded"
                width={600}
                height={400}
              />
              <button
                onClick={() => setSelectedImage(img)}
                className="mt-3 text-sm px-4 py-1 bg-orange-500 text-white rounded hover:bg-orange-600"
              >
                عرض المزيد
              </button>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full max-h-[80vh] overflow-auto bg-black rounded-lg shadow-lg"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()} // منع الغلق عند الضغط داخل الصورة
            >
              <Image
                src={selectedImage}
                alt="expanded"
                className="w-full h-auto rounded-t-lg"
              />
              <div className="p-4 text-right text-white">
                <h3 className="text-xl font-bold mb-2">تفاصيل العمل</h3>
                <p className="text-sm opacity-80">
                  هنا يمكنك إضافة شرح مختصر عن هذا المشروع أو التصميم.
                </p>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="mt-4 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded"
                >
                  إغلاق
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Works;
