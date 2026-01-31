import { motion, useScroll, useTransform } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(3, 7, 18, 0)', 'rgba(3, 7, 18, 0.95)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-5"
      style={{ backgroundColor }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo with Gradient */}
        <motion.button
          onClick={() => handleNavClick('#home')}
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="w-12 h-12 bg-gradient-to-br from-cyan-500 via-orange-500 to-yellow-500 rounded-xl flex items-center justify-center font-black text-xl relative overflow-hidden"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <span className="relative z-10">D</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-yellow-500 via-orange-500 to-cyan-500"
              animate={{
                rotate: [0, -360],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </motion.div>
          <div>
            <div className="text-xl font-black bg-gradient-to-r from-cyan-400 to-orange-400 bg-clip-text text-transparent">
              DESIGNER
            </div>
            <div className="text-xs text-gray-400 -mt-1">Creative Studio</div>
          </div>
        </motion.button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => handleNavClick(item.href)}
              className="text-gray-300 hover:text-white transition-colors relative group font-semibold"
              whileHover={{ y: -2 }}
            >
              {item.label}
              <motion.div
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-orange-500 origin-left rounded-full"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          ))}

          <motion.button
            onClick={scrollToContact}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-orange-500 rounded-xl text-white font-bold relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10">Hire Me</span>
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden text-white p-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-orange-500/20"
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden overflow-hidden"
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col gap-3 pt-6 pb-4">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => handleNavClick(item.href)}
              className="text-gray-300 hover:text-white transition-colors px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-orange-500/20 text-left font-semibold"
              initial={{ x: -20, opacity: 0 }}
              animate={isOpen ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: index * 0.1 }}
            >
              {item.label}
            </motion.button>
          ))}
          <motion.button
            onClick={scrollToContact}
            className="mx-4 px-6 py-3 bg-gradient-to-r from-cyan-500 to-orange-500 rounded-xl text-white font-bold"
            initial={{ x: -20, opacity: 0 }}
            animate={isOpen ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: navItems.length * 0.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me
          </motion.button>
        </div>
      </motion.div>

      {/* Backdrop Blur Effect */}
      {isScrolled && (
        <motion.div
          className="absolute inset-0 backdrop-blur-xl -z-10 pointer-events-none border-b border-cyan-500/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.nav>
  );
}
