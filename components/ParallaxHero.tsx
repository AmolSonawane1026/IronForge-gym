import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';

const ParallaxHero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const yBackend = useTransform(scrollY, [0, 500], [0, 150]);
  const yMiddle = useTransform(scrollY, [0, 500], [0, 50]);
  const yFront = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Smooth mouse movement
  const springConfig = { damping: 25, stiffness: 150 };
  const mouseX = useSpring(mousePosition.x, springConfig);
  const mouseY = useSpring(mousePosition.y, springConfig);

  return (
    <div ref={ref} className="relative h-screen w-full overflow-hidden bg-brand-dark flex items-center justify-center">
      
      {/* MAIN BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
         <motion.div style={{ y: yBackend, scale: 1.1 }} className="w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=2070&auto=format&fit=crop" 
              alt="Gym Atmosphere" 
              className="w-full h-full object-cover opacity-40 filter brightness-50" 
            />
         </motion.div>
      </div>

      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-brand-dark z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50 z-10 pointer-events-none" />

      {/* Decorative Elements replacing the random picsum images */}
      <motion.div 
        style={{ y: yBackend, x: mouseX.get() * -20, rotate: -15 }}
        className="absolute top-1/4 left-[10%] opacity-20 z-10 hidden md:block pointer-events-none"
      >
        <div className="w-64 h-64 rounded-full border-2 border-brand-red/30 blur-[2px]" />
      </motion.div>

      <motion.div 
        style={{ y: yBackend, x: mouseX.get() * 20, rotate: 10 }}
        className="absolute bottom-1/4 right-[5%] opacity-20 z-10 hidden md:block pointer-events-none"
      >
         <div className="w-80 h-80 rounded-full border-4 border-white/10 blur-[1px]" />
      </motion.div>

      {/* Middle Layer - Text Content */}
      <motion.div 
        style={{ y: yMiddle, opacity }}
        className="relative z-20 text-center px-4 max-w-5xl mx-auto"
      >
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block py-1 px-3 border border-brand-red text-brand-red text-sm font-bold tracking-[0.2em] uppercase mb-6 backdrop-blur-sm bg-black/30"
        >
          Est. 2024
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-heading font-bold text-white uppercase tracking-tighter leading-[0.9] mb-8 drop-shadow-2xl"
        >
          Transform <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">Your Body</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light drop-shadow-md"
        >
          Elevate your mind. Forge your legacy. Join the most advanced fitness facility designed for champions.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <Link to="/join" className="group relative px-8 py-4 bg-brand-red text-white font-heading font-bold uppercase tracking-wider overflow-hidden shadow-lg shadow-brand-red/20">
            <span className="relative z-10 group-hover:text-white transition-colors">Start Your Journey</span>
            <div className="absolute inset-0 bg-red-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
          </Link>
          <Link to="/programs" className="group px-8 py-4 border border-white text-white font-heading font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm bg-black/10">
            Explore Programs
          </Link>
        </motion.div>
      </motion.div>

      {/* Front Layer - Floating Close Objects */}
      <motion.div 
        style={{ y: yFront, x: mouseX.get() * 30 }}
        className="absolute -bottom-20 -left-20 w-96 h-96 z-30 opacity-40 hidden lg:block pointer-events-none"
      >
        <div className="w-full h-full bg-brand-red blur-[120px] rounded-full mix-blend-screen" />
      </motion.div>
      
      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </div>
  );
};

export default ParallaxHero;