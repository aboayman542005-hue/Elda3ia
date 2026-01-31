import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function CreativeBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Floating design tools
  const tools = [
    { icon: '✏️', x: 10, y: 20, delay: 0, duration: 8 },
    { icon: '🎨', x: 80, y: 30, delay: 1, duration: 10 },
    { icon: '✂️', x: 15, y: 70, delay: 2, duration: 9 },
    { icon: '📐', x: 85, y: 60, delay: 1.5, duration: 11 },
    { icon: '🖌️', x: 50, y: 15, delay: 0.5, duration: 7 },
    { icon: '🖍️', x: 40, y: 80, delay: 2.5, duration: 8.5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Gradient Mesh Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-cyan-950/20 to-orange-950/20" />
      
      {/* Animated Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <motion.path
              d="M 50 0 L 0 0 0 50"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-cyan-400"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Floating Design Tools */}
      {tools.map((tool, index) => (
        <motion.div
          key={index}
          className="absolute text-4xl opacity-20"
          style={{
            left: `${tool.x}%`,
            top: `${tool.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: tool.duration,
            delay: tool.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {tool.icon}
        </motion.div>
      ))}

      {/* Animated Brush Strokes */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="brushGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="brushGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#eab308" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Brush Stroke 1 */}
        <motion.path
          d="M 0,100 Q 250,80 500,100 T 1000,100"
          stroke="url(#brushGrad1)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: [0, 1, 1, 0],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Brush Stroke 2 */}
        <motion.path
          d="M 1000,200 Q 750,220 500,200 T 0,200"
          stroke="url(#brushGrad2)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: [0, 1, 1, 0],
            opacity: [0, 0.5, 0.5, 0],
          }}
          transition={{
            duration: 10,
            delay: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Brush Stroke 3 */}
        <motion.path
          d="M 500,400 Q 600,350 700,400 Q 800,450 900,400"
          stroke="url(#brushGrad1)"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: [0, 1, 1, 0],
            opacity: [0, 0.4, 0.4, 0],
          }}
          transition={{
            duration: 12,
            delay: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </svg>

      {/* Floating Color Palette Circles */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2), transparent)',
        }}
        animate={{
          scale: [1, 1.5, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-1/3 right-1/4 w-40 h-40 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(249, 115, 22, 0.2), transparent)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      <motion.div
        className="absolute top-1/2 right-1/3 w-28 h-28 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(234, 179, 8, 0.15), transparent)',
        }}
        animate={{
          scale: [1, 1.4, 1],
          x: [0, 30, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* Mouse Follower Gradient */}
      <motion.div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15), transparent 70%)',
          x: mousePosition.x - 192,
          y: mousePosition.y - 192,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 200,
        }}
      />
    </div>
  );
}
