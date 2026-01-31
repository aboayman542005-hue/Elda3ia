import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Mail, MapPin, Phone, Send, Github, Dribbble, Linkedin, Instagram, Check, Zap } from 'lucide-react';

const contactInfo = [
  { 
    icon: Mail, 
    label: 'Email', 
    value: 'hello@designer.com', 
    link: 'mailto:hello@designer.com',
    color: 'from-cyan-500 to-cyan-600',
  },
  { 
    icon: Phone, 
    label: 'Phone', 
    value: '+1 234 567 890', 
    link: 'tel:+1234567890',
    color: 'from-orange-500 to-orange-600',
  },
  { 
    icon: MapPin, 
    label: 'Location', 
    value: 'New York, USA', 
    link: 'https://maps.google.com',
    color: 'from-yellow-500 to-yellow-600',
  },
];

const socialLinks = [
  { icon: Dribbble, label: 'Dribbble', color: 'from-pink-500 to-pink-600', url: 'https://dribbble.com' },
  { icon: Github, label: 'Github', color: 'from-gray-600 to-gray-700', url: 'https://github.com' },
  { icon: Linkedin, label: 'LinkedIn', color: 'from-blue-500 to-blue-600', url: 'https://linkedin.com' },
  { icon: Instagram, label: 'Instagram', color: 'from-purple-500 via-pink-500 to-orange-500', url: 'https://instagram.com' },
];

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [focused, setFocused] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsSubmitted(true);
    
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
            className="inline-flex items-center gap-3 text-6xl mb-6"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            💬
            <Zap className="w-12 h-12 text-yellow-400" />
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
            LET'S CONNECT
          </h2>
          
          <p className="text-gray-400 max-w-2xl mx-auto text-xl">
            Have a project in mind? Let's create something <span className="text-cyan-400 font-bold">extraordinary</span> together
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Contact Cards */}
            <div className="space-y-6 mb-12">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative p-6 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm rounded-3xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden block"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-5`}
                      transition={{ duration: 0.3 }}
                    />

                    <div className="relative flex items-center gap-4">
                      <motion.div
                        className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shadow-lg`}
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: index * 0.3,
                        }}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </motion.div>
                      <div>
                        <p className="text-gray-400 text-sm mb-1 font-semibold">{item.label}</p>
                        <p className="text-white font-bold text-lg">{item.value}</p>
                      </div>
                    </div>

                    {/* Corner Glow */}
                    <motion.div
                      className={`absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br ${item.color} rounded-full blur-2xl pointer-events-none`}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.2, 0.4, 0.2],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: index * 0.5,
                      }}
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-2xl font-black mb-6 text-white flex items-center gap-2">
                <span className="text-3xl">🌟</span>
                Follow Me
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-16 h-16 bg-gradient-to-br ${social.color} rounded-2xl flex items-center justify-center relative overflow-hidden group shadow-lg`}
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      animate={{
                        y: [0, -8, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: index * 0.2,
                      }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ y: '100%' }}
                        whileHover={{ y: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                      <Icon className="w-6 h-6 text-white relative z-10" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Name Input */}
              <motion.div
                className="relative"
                whileFocusWithin={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-6 py-5 bg-gray-900/50 backdrop-blur-sm rounded-2xl border-2 border-gray-700/50 focus:border-cyan-500 outline-none text-white placeholder-gray-500 transition-all duration-300 font-semibold"
                />
                {focused === 'name' && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-orange-500/20 pointer-events-none"
                    layoutId="input-glow"
                  />
                )}
              </motion.div>

              {/* Email Input */}
              <motion.div
                className="relative"
                whileFocusWithin={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-6 py-5 bg-gray-900/50 backdrop-blur-sm rounded-2xl border-2 border-gray-700/50 focus:border-orange-500 outline-none text-white placeholder-gray-500 transition-all duration-300 font-semibold"
                />
                {focused === 'email' && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/20 to-yellow-500/20 pointer-events-none"
                    layoutId="input-glow"
                  />
                )}
              </motion.div>

              {/* Subject Input */}
              <motion.div
                className="relative"
                whileFocusWithin={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  onFocus={() => setFocused('subject')}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-6 py-5 bg-gray-900/50 backdrop-blur-sm rounded-2xl border-2 border-gray-700/50 focus:border-yellow-500 outline-none text-white placeholder-gray-500 transition-all duration-300 font-semibold"
                />
                {focused === 'subject' && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-500/20 to-cyan-500/20 pointer-events-none"
                    layoutId="input-glow"
                  />
                )}
              </motion.div>

              {/* Message Textarea */}
              <motion.div
                className="relative"
                whileFocusWithin={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <textarea
                  rows={6}
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleInputChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  required
                  className="w-full px-6 py-5 bg-gray-900/50 backdrop-blur-sm rounded-2xl border-2 border-gray-700/50 focus:border-cyan-500 outline-none text-white placeholder-gray-500 resize-none transition-all duration-300 font-semibold"
                />
                {focused === 'message' && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-orange-500/20 to-yellow-500/20 pointer-events-none"
                    layoutId="input-glow"
                  />
                )}
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="w-full px-8 py-6 bg-gradient-to-r from-cyan-500 via-orange-500 to-yellow-500 rounded-2xl font-black text-xl flex items-center justify-center gap-3 relative overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitted}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-orange-500 to-cyan-500"
                  animate={{
                    x: isSubmitted ? 0 : ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: isSubmitted ? 0 : Infinity,
                    ease: 'linear',
                  }}
                />
                {isSubmitted ? (
                  <>
                    <Check className="w-6 h-6 relative z-10" />
                    <span className="relative z-10">Message Sent! ✨</span>
                  </>
                ) : (
                  <>
                    <span className="relative z-10">Send Message</span>
                    <Send className="w-6 h-6 relative z-10" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="text-center mt-20 pt-12 border-t border-gray-800"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.p
            className="text-gray-400 text-lg"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            © 2024 Creative Designer. Crafted with <span className="text-orange-400">❤️</span> and <span className="text-cyan-400">creativity</span>
          </motion.p>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute bottom-20 left-20 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute top-40 right-20 text-6xl opacity-10 pointer-events-none"
        animate={{
          rotate: [0, 360],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        ✉️
      </motion.div>
    </section>
  );
}
