import { motion, useAnimation } from 'motion/react';
import { useEffect, useState } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

export function Hero() {
  const [typedText, setTypedText] = useState('');
  const fullText = 'GRAPHIC DESIGNER';
  const controls = useAnimation();

  // Typing animation
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 150);

    return () => clearInterval(typingInterval);
  }, []);

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Animated Brush Drawing Canvas */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        <defs>
          <linearGradient id="brushStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#eab308" />
          </linearGradient>
        </defs>

        {/* Animated Drawing Brush Stroke */}
        <motion.path
          d="M 100,300 Q 300,100 500,300 T 900,300"
          stroke="url(#brushStroke)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          opacity="0.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: 'easeInOut', repeat: Infinity, repeatDelay: 2 }}
        />

        {/* Second Brush Stroke */}
        <motion.path
          d="M 200,500 Q 400,400 600,500 T 1000,500"
          stroke="url(#brushStroke)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          opacity="0.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, delay: 1, ease: 'easeInOut', repeat: Infinity, repeatDelay: 2 }}
        />
      </svg>

      {/* Animated Pencil Drawing */}
      <motion.div
        className="absolute top-1/4 right-1/4 pointer-events-none"
        animate={{
          x: [0, 100, 200, 100, 0],
          y: [0, -50, 0, 50, 0],
          rotate: [0, -15, 0, 15, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ zIndex: 1 }}
      >
        <div className="text-6xl opacity-40">✏️</div>
      </motion.div>

      {/* Animated Brush */}
      <motion.div
        className="absolute bottom-1/3 left-1/4 pointer-events-none"
        animate={{
          x: [0, -80, -160, -80, 0],
          y: [0, 40, 0, -40, 0],
          rotate: [0, 25, 0, -25, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ zIndex: 1 }}
      >
        <div className="text-6xl opacity-40">🖌️</div>
      </motion.div>

      <div className="max-w-7xl w-full relative" style={{ zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 mb-8 bg-gradient-to-r from-cyan-500/10 to-orange-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm"
            animate={{
              boxShadow: [
                '0 0 20px rgba(6, 182, 212, 0.3)',
                '0 0 40px rgba(249, 115, 22, 0.3)',
                '0 0 20px rgba(6, 182, 212, 0.3)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-100 font-semibold">Creative Visual Designer</span>
          </motion.div>

          {/* Main Typed Text - Larger and More Prominent */}
          <div className="mb-6 relative">
            <motion.h1
              className="text-7xl md:text-9xl font-black mb-2 tracking-tight relative inline-block"
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                letterSpacing: '-0.02em',
              }}
            >
              {typedText.split('').map((char, index) => (
                <motion.span
                  key={index}
                  className="inline-block"
                  style={{
                    background: `linear-gradient(135deg, 
                      ${index % 3 === 0 ? '#06b6d4' : index % 3 === 1 ? '#f97316' : '#eab308'} 0%,
                      ${index % 3 === 0 ? '#0891b2' : index % 3 === 1 ? '#ea580c' : '#ca8a04'} 100%
                    )`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                  initial={{ opacity: 0, y: 50, rotateX: 90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
              <motion.span
                className="inline-block w-1 h-20 md:h-32 bg-gradient-to-b from-cyan-400 to-orange-400 ml-2"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </motion.h1>
          </div>

          {/* Animated Subtitle */}
          <motion.div
            className="text-2xl md:text-4xl mb-4 font-bold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
          >
            {['Transforming', 'Ideas', 'Into', 'Art'].map((word, index) => (
              <motion.span
                key={index}
                className="inline-block mx-2"
                style={{
                  color: index % 2 === 0 ? '#06b6d4' : '#f97316',
                }}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  delay: 2 + index * 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          {/* Description with Draw Effect */}
          <motion.p
            className="text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
          >
            Crafting stunning visual experiences with{' '}
            <span className="text-cyan-400 font-bold">creativity</span>,{' '}
            <span className="text-orange-400 font-bold">passion</span>, and{' '}
            <span className="text-yellow-400 font-bold">innovation</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 0.8 }}
          >
            <motion.button
              onClick={scrollToPortfolio}
              className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 to-orange-500 rounded-2xl font-bold text-lg overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4 }}
              />
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <span className="text-2xl">🎨</span>
              </span>
            </motion.button>

            <motion.button
              onClick={scrollToContact}
              className="px-10 py-5 border-2 border-cyan-500/50 rounded-2xl font-bold text-lg backdrop-blur-sm hover:bg-cyan-500/10 transition-all relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-orange-500/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />
              <span className="relative z-10">Let's Talk</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={scrollToPortfolio}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
          animate={{
            y: [0, 15, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{ scale: 1.1 }}
        >
          <span className="text-cyan-400 text-sm font-semibold">Scroll</span>
          <ArrowDown className="w-6 h-6 text-orange-400" />
        </motion.button>
      </div>

      {/* Floating Color Swatches */}
      <motion.div
        className="absolute top-20 right-20 w-16 h-16 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 pointer-events-none"
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ zIndex: 1 }}
      />
      <motion.div
        className="absolute bottom-32 left-20 w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 pointer-events-none"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ zIndex: 1 }}
      />
      <motion.div
        className="absolute top-1/2 left-10 w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 pointer-events-none"
        animate={{
          rotate: -360,
          x: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ zIndex: 1 }}
      />
    </section>
  );
}
