import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Eye, Heart, Zap } from 'lucide-react';

const portfolioItems = [
  {
    id: 1,
    title: 'Abstract Dreams',
    category: 'Digital Art',
    image: 'https://images.unsplash.com/photo-1651085039733-ff793bd5af27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwZ3JhcGhpYyUyMGRlc2lnbiUyMGFydHxlbnwxfHx8fDE3Njk4ODcwNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 234,
    views: 1420,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 2,
    title: 'Brand Identity',
    category: 'Logo Design',
    image: 'https://images.unsplash.com/photo-1758914224092-2aba0d39c923?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsb2dvJTIwYnJhbmRpbmclMjBkZXNpZ258ZW58MXx8fHwxNzY5ODg3MDgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 189,
    views: 980,
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 3,
    title: 'Creative Poster',
    category: 'Print Design',
    image: 'https://images.unsplash.com/photo-1767652723573-161f1c223d63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBvc3RlciUyMGRlc2lnbiUyMGFydHdvcmt8ZW58MXx8fHwxNzY5ODg3MDgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 312,
    views: 2100,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    id: 4,
    title: 'Brand Revolution',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1760386129108-d17b9cdfc4fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwY3JlYXRpdmUlMjBkZXNpZ258ZW58MXx8fHwxNzY5ODg3MDgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 267,
    views: 1650,
    color: 'from-green-500 to-cyan-500',
  },
  {
    id: 5,
    title: 'Digital Illustration',
    category: 'Illustration',
    image: 'https://images.unsplash.com/photo-1736175549681-c24c552da1e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwdmlicmFudHxlbnwxfHx8fDE3Njk4ODcwODB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 421,
    views: 3200,
    color: 'from-pink-500 to-purple-500',
  },
  {
    id: 6,
    title: 'Typography Art',
    category: 'Typography',
    image: 'https://images.unsplash.com/photo-1744055858656-1d5a2de3f476?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZGVzaWduJTIwY29sb3JmdWx8ZW58MXx8fHwxNzY5ODg3MDgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 198,
    views: 1340,
    color: 'from-blue-500 to-cyan-500',
  },
];

export function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 text-cyan-400 mb-6 text-2xl"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Zap className="w-6 h-6" />
            <span className="font-bold">Featured Work</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
            MY PORTFOLIO
          </h2>
          
          <motion.p
            className="text-xl text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Where creativity meets execution - A collection of my finest visual stories
          </motion.p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group relative cursor-pointer"
            >
              <motion.div
                className="relative overflow-hidden rounded-3xl aspect-[4/5] bg-gray-900"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Image */}
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: hoveredId === item.id ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.6 }}
                />

                {/* Gradient Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent"
                  animate={{ 
                    opacity: hoveredId === item.id ? 1 : 0.7,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Animated Border */}
                <motion.div
                  className={`absolute inset-0 rounded-3xl p-[2px] bg-gradient-to-r ${item.color}`}
                  animate={{
                    opacity: hoveredId === item.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-full h-full rounded-3xl bg-gray-950" />
                </motion.div>

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
                  {/* Stats */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{
                      y: hoveredId === item.id ? 0 : 20,
                      opacity: hoveredId === item.id ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-4 text-sm text-gray-300 mb-4"
                  >
                    <motion.span 
                      className="flex items-center gap-1 bg-gray-800/80 backdrop-blur-sm px-3 py-1 rounded-full"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Eye className="w-4 h-4 text-cyan-400" />
                      {item.views}
                    </motion.span>
                    <motion.span 
                      className="flex items-center gap-1 bg-gray-800/80 backdrop-blur-sm px-3 py-1 rounded-full"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Heart className="w-4 h-4 text-orange-400" />
                      {item.likes}
                    </motion.span>
                  </motion.div>

                  {/* Category Badge */}
                  <motion.span
                    className={`inline-block px-4 py-2 bg-gradient-to-r ${item.color} backdrop-blur-sm rounded-full text-sm font-bold mb-3 w-fit`}
                    animate={{
                      scale: hoveredId === item.id ? 1.05 : 1,
                      x: hoveredId === item.id ? 5 : 0,
                    }}
                  >
                    {item.category}
                  </motion.span>

                  {/* Title */}
                  <motion.h3
                    className="text-3xl font-black mb-2"
                    animate={{
                      x: hoveredId === item.id ? 5 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.title}
                  </motion.h3>
                </div>

                {/* Hover Glow Effect */}
                <motion.div
                  className={`absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r ${item.color} rounded-full blur-3xl`}
                  initial={{ scale: 0, x: '-50%', y: '-50%' }}
                  animate={{
                    scale: hoveredId === item.id ? 1 : 0,
                    opacity: hoveredId === item.id ? 0.3 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>

              {/* Floating Number Badge */}
              <motion.div
                className={`absolute -top-4 -right-4 w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shadow-2xl z-20 font-black text-lg rotate-12`}
                animate={{
                  rotate: hoveredId === item.id ? 0 : 12,
                  scale: hoveredId === item.id ? 1.2 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                #{item.id}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="px-10 py-5 bg-gradient-to-r from-cyan-500 to-orange-500 rounded-2xl font-bold text-lg relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4 }}
            />
            <span className="relative z-10">View All Projects</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 right-20 w-32 h-32 border-2 border-cyan-500/20 rounded-full pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          rotate: 360,
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      <motion.div
        className="absolute bottom-40 left-10 text-6xl opacity-10 pointer-events-none"
        animate={{
          rotate: [0, 360],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        🎨
      </motion.div>
    </section>
  );
}
