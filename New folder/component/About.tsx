import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Zap, Users, TrendingUp, Download, Sparkles } from 'lucide-react';

const stats = [
  { icon: Award, label: 'Awards Won', value: '15+', color: 'from-cyan-500 to-cyan-600', emoji: '🏆' },
  { icon: Zap, label: 'Projects Done', value: '200+', color: 'from-orange-500 to-orange-600', emoji: '⚡' },
  { icon: Users, label: 'Happy Clients', value: '150+', color: 'from-yellow-500 to-yellow-600', emoji: '😊' },
  { icon: TrendingUp, label: 'Years Experience', value: '5+', color: 'from-green-500 to-green-600', emoji: '📈' },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const downloadResume = () => {
    const resumeContent = `GRAPHIC DESIGNER - CREATIVE PORTFOLIO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 PROFILE
Name: Creative Visual Designer
Experience: 5+ Years in Graphic Design
Projects Completed: 200+
Happy Clients: 150+
Industry Awards: 15+

🎨 EXPERTISE
• Adobe Creative Suite (Expert)
• Brand Identity Design
• Digital Illustration
• Typography & Layout
• UI/UX Design
• Motion Graphics
• Print & Digital Media

🏆 ACHIEVEMENTS
• 15+ International Design Awards
• Featured in Top Design Magazines
• Collaborated with Fortune 500 Companies
• Built Brands from Ground Up

📧 CONTACT
Email: hello@creativedesigner.com
Phone: +1 234 567 890
Location: New York, USA
Portfolio: www.creativedesigner.com

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Let's create something amazing together!
    `;
    
    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Creative_Designer_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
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
            className="inline-flex items-center gap-2 text-orange-400 mb-6 text-2xl"
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Sparkles className="w-6 h-6" />
            <span className="font-bold">About Me</span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-orange-400 via-yellow-400 to-cyan-400 bg-clip-text text-transparent">
            MY STORY
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative Quote */}
            <motion.div
              className="text-8xl text-cyan-500/20 font-black mb-4"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              "
            </motion.div>
            
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <motion.p
                className="relative pl-6 border-l-4 border-gradient-to-b from-cyan-500 to-orange-500"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 }}
              >
                <span className="absolute -left-2 top-0 w-4 h-4 bg-cyan-500 rounded-full animate-pulse" />
                I'm a <span className="text-cyan-400 font-bold">passionate graphic designer</span> who 
                believes that every design should tell a compelling story. With years of experience in 
                transforming ideas into stunning visual experiences.
              </motion.p>
              
              <motion.p
                className="relative pl-6 border-l-4 border-gradient-to-b from-orange-500 to-yellow-500"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
              >
                <span className="absolute -left-2 top-0 w-4 h-4 bg-orange-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                My approach combines <span className="text-orange-400 font-bold">artistic vision</span> with 
                strategic thinking, ensuring that every project not only looks beautiful but also achieves 
                its goals and resonates with its audience.
              </motion.p>

              <motion.p
                className="relative pl-6 border-l-4 border-gradient-to-b from-yellow-500 to-cyan-500"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                <span className="absolute -left-2 top-0 w-4 h-4 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                From <span className="text-yellow-400 font-bold">brand identities</span> to digital illustrations, 
                I bring brands to life through creative and innovative design solutions.
              </motion.p>
            </div>

            <motion.button
              onClick={downloadResume}
              className="mt-10 px-10 py-5 bg-gradient-to-r from-cyan-500 via-orange-500 to-yellow-500 rounded-2xl font-bold text-lg relative overflow-hidden group flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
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
              <Download className="w-6 h-6 relative z-10" />
              <span className="relative z-10">Download Resume</span>
            </motion.button>
          </motion.div>

          {/* Right Side - Stats Grid */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  className="relative group"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                >
                  <motion.div
                    className="relative p-8 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm rounded-3xl border border-gray-700/50 overflow-hidden"
                    whileHover={{ borderColor: 'rgba(6, 182, 212, 0.5)' }}
                  >
                    {/* Animated Background */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10`}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Emoji Icon */}
                    <motion.div
                      className="text-5xl mb-4"
                      animate={{
                        y: [0, -10, 0],
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: index * 0.2,
                      }}
                    >
                      {stat.emoji}
                    </motion.div>

                    {/* Value */}
                    <motion.div
                      className={`text-5xl font-black mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={isInView ? { scale: 1, opacity: 1 } : {}}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    >
                      {stat.value}
                    </motion.div>

                    {/* Label */}
                    <div className="text-gray-400 font-semibold">{stat.label}</div>

                    {/* Corner Decoration */}
                    <motion.div
                      className="absolute top-2 right-2 w-8 h-8 rounded-full border-2 border-cyan-500/20 pointer-events-none"
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />

                    {/* Glowing Effect */}
                    <motion.div
                      className={`absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br ${stat.color} rounded-full blur-2xl pointer-events-none`}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.2, 0.4, 0.2],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: index * 0.3,
                      }}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Floating Decorative Tools */}
      <motion.div
        className="absolute top-1/4 left-10 text-6xl opacity-20 pointer-events-none"
        animate={{
          rotate: [0, 360],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        ✏️
      </motion.div>
      
      <motion.div
        className="absolute bottom-20 right-20 text-5xl opacity-20 pointer-events-none"
        animate={{
          rotate: [0, -360],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        🎨
      </motion.div>
    </section>
  );
}
