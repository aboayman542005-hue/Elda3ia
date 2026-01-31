import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

const skills = [
  {
    name: 'Photoshop',
    level: 95,
    color: 'from-blue-400 to-blue-600',
    icon: '🖼️',
    description: 'Photo editing & manipulation',
  },
  {
    name: 'Illustrator',
    level: 92,
    color: 'from-orange-400 to-orange-600',
    icon: '✏️',
    description: 'Vector graphics & logos',
  },
  {
    name: 'Figma',
    level: 88,
    color: 'from-purple-400 to-purple-600',
    icon: '🎨',
    description: 'UI/UX & interface design',
  },
  {
    name: 'After Effects',
    level: 85,
    color: 'from-pink-400 to-pink-600',
    icon: '🎬',
    description: 'Motion graphics & animation',
  },
  {
    name: 'InDesign',
    level: 90,
    color: 'from-red-400 to-red-600',
    icon: '📄',
    description: 'Layout & publication',
  },
  {
    name: 'Creative Suite',
    level: 98,
    color: 'from-yellow-400 to-yellow-600',
    icon: '⚡',
    description: 'Full Adobe ecosystem',
  },
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block text-6xl mb-6"
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            🚀
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
            MY SKILLS
          </h2>
          
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Mastering the tools that bring creative visions to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative p-8 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm rounded-3xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden">
                {/* Background Glow */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-5`}
                  transition={{ duration: 0.3 }}
                />

                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <motion.div
                      className="text-5xl"
                      animate={{
                        rotate: [0, 15, -15, 0],
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: index * 0.2,
                      }}
                    >
                      {skill.icon}
                    </motion.div>
                    <div>
                      <h3 className="font-black text-2xl text-white mb-1">{skill.name}</h3>
                      <p className="text-gray-400 text-sm">{skill.description}</p>
                    </div>
                  </div>

                  {/* Percentage Badge */}
                  <motion.div
                    className={`px-4 py-2 bg-gradient-to-r ${skill.color} rounded-2xl text-white font-black text-xl shadow-lg`}
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.2,
                    }}
                  >
                    {skill.level}%
                  </motion.div>
                </div>

                {/* Progress Bar Container */}
                <div className="relative h-4 bg-gray-700/50 rounded-full overflow-hidden mb-4">
                  {/* Animated Progress Fill */}
                  <motion.div
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${skill.color} rounded-full relative overflow-hidden`}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1.5, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
                  >
                    {/* Shimmer Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      animate={{
                        x: ['-100%', '200%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: index * 0.3,
                      }}
                    />
                  </motion.div>

                  {/* Glowing Dot at End */}
                  <motion.div
                    className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-gradient-to-r ${skill.color} rounded-full shadow-lg`}
                    initial={{ left: 0 }}
                    animate={isInView ? { left: `calc(${skill.level}% - 10px)` } : {}}
                    transition={{ duration: 1.5, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
                  >
                    <motion.div
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${skill.color}`}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0.5, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  </motion.div>
                </div>

                {/* Skill Level Markers */}
                <div className="flex justify-between text-xs text-gray-500 font-semibold">
                  <span>Beginner</span>
                  <span>Intermediate</span>
                  <span>Expert</span>
                </div>

                {/* Corner Glow */}
                <motion.div
                  className={`absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br ${skill.color} rounded-full blur-3xl pointer-events-none`}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.4,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.p
            className="text-gray-400 mb-8 text-xl"
            animate={{
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            Ready to see these skills in action? ✨
          </motion.p>
          
          <motion.button
            onClick={scrollToContact}
            className="px-12 py-6 bg-gradient-to-r from-cyan-500 via-orange-500 to-yellow-500 rounded-2xl font-black text-xl relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-orange-500 to-cyan-500"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            <span className="relative z-10 flex items-center gap-3">
              Let's Create Together
              <span className="text-2xl">🚀</span>
            </span>
          </motion.button>
        </motion.div>
      </div>

      {/* Floating Design Elements */}
      <motion.div
        className="absolute top-40 right-10 text-7xl opacity-10 pointer-events-none"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        🎨
      </motion.div>
      
      <motion.div
        className="absolute bottom-20 left-20 text-6xl opacity-10 pointer-events-none"
        animate={{
          y: [0, -30, 0],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        ✏️
      </motion.div>
    </section>
  );
}
