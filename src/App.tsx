/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Check, Star, MessageCircle, MapPin, Phone, 
  Clock, Facebook, Instagram, Twitter, ChevronRight, 
  Calculator, Dumbbell, ArrowRight
} from 'lucide-react';
import { 
  GYM_DETAILS, SERVICES, MEMBERSHIP_PLANS, 
  TRAINERS, REVIEWS, FAQS, GALLERY_IMAGES 
} from './constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Plans', href: '#plans' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-bg-dark/95 backdrop-blur-md border-b border-white/10 py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white">
        <a href="#" className="text-2xl font-display font-bold text-primary flex items-center gap-2 tracking-tight">
          <Dumbbell className="w-8 h-8" />
          FITNESS BLOCK
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-primary transition-colors font-medium text-sm lg:text-base">
              {link.name}
            </a>
          ))}
          <a href={GYM_DETAILS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-primary/90 text-black px-6 py-2.5 rounded-full font-bold transition-all transform hover:translate-y-[-2px] hover:shadow-[0_4px_20px_rgba(0,242,255,0.4)]">
            Join Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-bg-dark border-b border-white/10 overflow-hidden md:hidden glass-card"
          >
            <div className="p-6 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-xl font-medium border-b border-white/5 pb-2" 
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a href={GYM_DETAILS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-primary text-black px-6 py-4 rounded-xl font-bold text-center">
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16 px-6">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-4xl md:text-6xl font-bold mb-6 font-display ${light ? 'text-white' : 'text-white'}`}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed"
      >
        {subtitle}
      </motion.p>
    )}
    <div className="w-24 h-1.5 bg-primary mx-auto mt-8 rounded-full shadow-[0_0_15px_rgba(0,242,255,0.5)]" />
  </div>
);

const BMICalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    if (weight && height) {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      const val = w / (h * h);
      setBmi(Math.round(val * 10) / 10);
    }
  };

  const getBMICategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-blue-400' };
    if (val < 25) return { label: 'Normal Weight', color: 'text-green-400' };
    if (val < 30) return { label: 'Overweight', color: 'text-yellow-400' };
    return { label: 'Obese', color: 'text-red-400' };
  };

  return (
    <div className="glass-card p-10 rounded-[2.5rem] max-w-md mx-auto relative overflow-hidden">
      <div className="absolute -top-10 -right-10 p-4 opacity-5">
        <Dumbbell size={200} className="text-primary" />
      </div>
      <h3 className="text-3xl font-bold mb-8 flex items-center gap-3 font-display">
        <Calculator className="text-primary" /> BMI Tool
      </h3>
      <div className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">Weight (kg)</label>
          <input 
            type="number" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary transition-all text-white placeholder:text-white/20"
            placeholder="e.g. 70"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">Height (cm)</label>
          <input 
            type="number" 
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary transition-all text-white placeholder:text-white/20"
            placeholder="e.g. 175"
          />
        </div>
        <button 
          onClick={calculateBMI}
          className="w-full bg-primary text-black font-bold py-4 rounded-2xl transition-all transform hover:translate-y-[-2px] hover:shadow-lg active:scale-95"
        >
          Calculate Performance
        </button>

        {bmi && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="pt-8 border-t border-white/10 text-center"
          >
            <p className="text-gray-400 text-sm font-medium mb-1">Your Result</p>
            <p className="text-6xl font-bold mb-3 font-display text-white">{bmi}</p>
            <div className={`inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 font-bold ${getBMICategory(bmi).color}`}>
              {getBMICategory(bmi).label}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="bg-bg-dark selection:bg-primary/30">
      <Navbar />

      {/* Hero Section */}
      <header className="relative min-h-[90vh] md:h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop" 
            alt="Elite Fitness Training" 
            className="w-full h-full object-cover opacity-30 grayscale saturate-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/60 to-transparent" />
          <div className="absolute inset-0 bg-radial-gradient from-primary/5 to-transparent opacity-50" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block px-5 py-2 rounded-full glass-card border border-primary/30 text-primary text-xs font-bold tracking-[0.2em] mb-8 uppercase animate-pulse">
              Premier Akure Athletic Club
            </span>
            <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-none font-display">
              Transform Your <br className="hidden md:block" /> Life at <span className="text-primary italic">Fitness Block</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed font-medium">
              Akure’s most advanced training facility. Engineered for results. Built for the dedicated. Your journey to elite performance starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="#plans" className="w-full sm:w-auto bg-primary text-black px-12 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:translate-y-[-4px] hover:shadow-[0_10px_30px_rgba(0,242,255,0.4)] active:scale-95">
                Join The Movement <ArrowRight size={22} />
              </a>
              <a href={GYM_DETAILS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto glass-card text-white px-12 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all hover:bg-white/10 active:scale-95 group">
                <MessageCircle size={22} className="group-hover:scale-110 transition-transform" /> WhatsApp Inquiry
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-20 hidden md:block"
        >
            <div className="w-1 h-20 bg-gradient-to-b from-primary to-transparent rounded-full" />
        </motion.div>
      </header>

      {/* About Section */}
      <section id="about" className="py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-primary/10 blur-[120px] rounded-full -z-10" />
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white/5">
                <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop" 
                alt="Elite Gym Interior" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                />
                <div className="absolute bottom-10 left-10 glass-card p-6 rounded-2xl max-w-[240px] border-l-4 border-l-primary">
                    <p className="text-primary font-bold text-4xl mb-1">100%</p>
                    <p className="text-white font-bold text-lg leading-tight uppercase tracking-tight">Dedicated to Your Progress</p>
                </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="inline-block px-4 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-4">
              Our Philosophy
            </div>
            <h2 className="text-4xl md:text-6xl font-bold leading-[1.1] font-display">
              Uncompromising <span className="text-primary italic">Standard</span> for Akure 
            </h2>
            <p className="text-gray-400 text-xl leading-relaxed">
              Fitness Block was founded on the belief that everyone deserves access to world-class training facilities. Our space is meticulously designed to push your limits, whether you're a professional athlete or just starting your journey.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              {[
                { title: "Modern Gear", desc: "Scientific equipment" },
                { title: "7-Day Open", desc: "Always available" },
                { title: "Pro Coaching", desc: "Elite guidance" },
                { title: "Affordable", desc: "High value plans" }
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="p-3 glass-card rounded-2xl h-fit">
                    <Check size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-tight">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-6">
                <a href={GYM_DETAILS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-primary font-bold text-lg hover:gap-5 transition-all group">
                    Join The Community <ArrowRight size={24} className="transition-transform group-hover:translate-x-1" />
                </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Proprietary training programs tailored for peak muscle hypertrophy, explosive power, and lean body mass.">
            Elite Disciplines
          </SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative h-[500px] rounded-[2.5rem] overflow-hidden glass-card transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              >
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-20 filter grayscale scale-105 group-hover:scale-100 group-hover:opacity-40 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/30 to-transparent" />
                <div className="relative h-full p-10 flex flex-col justify-end">
                  <div className="mb-6 p-4 glass-card inline-block rounded-2xl w-fit group-hover:bg-primary group-hover:text-black transition-all">
                    {service.icon}
                  </div>
                  <h3 className="text-3xl font-bold mb-4 font-display group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-lg line-clamp-4 group-hover:text-gray-300">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section id="plans" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Engineered to provide maximum results with flexible commitment levels for Akure lifters.">
            Tiered Access
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {MEMBERSHIP_PLANS.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col p-10 rounded-[2.5rem] relative group transition-all duration-500 ${plan.popular ? 'bg-primary text-black scale-105 shadow-2xl' : 'glass-card text-white hover:border-primary/40'}`}
              >
                {plan.popular && (
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-white text-black rounded-full font-bold text-xs uppercase tracking-[0.2em] shadow-lg">
                    Highest Value
                  </span>
                )}
                <div className="mb-10 text-center">
                    <h3 className={`text-sm font-bold mb-4 uppercase tracking-[0.3em] ${plan.popular ? 'text-black/60' : 'text-primary'}`}>{plan.name}</h3>
                    <div className="flex items-center justify-center gap-1">
                        <span className="text-5xl font-bold font-display">₦{plan.price}</span>
                        <span className={`text-sm font-bold opacity-60`}>/{plan.period.charAt(0)}</span>
                    </div>
                </div>
                
                <div className="space-y-5 mb-12 flex-grow">
                  {plan.features.map(feature => (
                    <div key={feature} className="flex items-start gap-4">
                      <div className={`p-0.5 rounded-full ${plan.popular ? 'bg-black/20' : 'bg-primary/20'}`}>
                        <Check size={16} className={`shrink-0 ${plan.popular ? 'text-black' : 'text-primary'}`} />
                      </div>
                      <span className="text-sm font-bold leading-tight tracking-tight opacity-90">{feature}</span>
                    </div>
                  ))}
                </div>

                <a 
                  href={GYM_DETAILS.whatsappUrl} 
                  target="_blank" rel="noopener noreferrer"
                  className={`w-full py-5 rounded-2xl font-bold text-center transition-all shadow-lg active:scale-95 ${plan.popular ? 'bg-black text-white hover:bg-black/90' : 'bg-primary text-black hover:scale-[1.02]'}`}
                >
                  Acquire Access
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics / BMI */}
      <section className="py-32 px-6 bg-primary/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-8"
          >
            <div className="inline-block px-4 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase">
                Performance Lab
            </div>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight font-display italic capitalize">Measure Your <span className="text-primary not-italic">Vitals</span></h2>
            <p className="text-gray-400 text-xl leading-relaxed">
              Body Mass Index (BMI) is a refined biometric calculation used to evaluate your weight relative to height. Use this professional tool to gauge your baseline metrics or track current progress toward elite body composition.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-card p-6 rounded-2xl">
                    <p className="text-primary font-bold mb-1 tracking-widest uppercase text-xs">Standard</p>
                    <p className="text-white text-lg font-bold">Scientific Accuracy</p>
                </div>
                <div className="glass-card p-6 rounded-2xl">
                    <p className="text-primary font-bold mb-1 tracking-widest uppercase text-xs">Goal</p>
                    <p className="text-white text-lg font-bold">Progressive Metrics</p>
                </div>
            </div>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, x: 40 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="lg:w-1/2 w-full"
          >
            <BMICalculator />
          </motion.div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Certified elite coaches dedicated to crushing your limits and optimizing every rep.">
            Elite Staff
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {TRAINERS.map((trainer, index) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative rounded-[3rem] overflow-hidden aspect-[4/5] mb-8 border border-white/5">
                  <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:scale-105 group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="glass-card px-4 py-1 rounded-full text-[10px] uppercase font-black tracking-[0.2em] text-primary">
                        {trainer.role}
                    </div>
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-2 group-hover:text-primary transition-colors font-display tracking-tight">{trainer.name}</h3>
                <p className="text-gray-500 text-lg font-medium">{trainer.specialty}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-32 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
            <SectionHeading subtitle="Real results from Akure lifters who decided to stop making excuses.">
                Wall of Progress
            </SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {REVIEWS.map((review, index) => (
                    <motion.div
                        key={review.name}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card p-10 rounded-[2.5rem] relative flex flex-col group hover:border-primary/20 transition-all duration-500"
                    >
                        <div className="flex gap-1 mb-6">
                            {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} size={14} fill="currentColor" className="text-primary group-hover:scale-110 transition-transform" />
                            ))}
                        </div>
                        <p className="text-xl italic text-gray-400 mb-10 leading-relaxed font-medium">
                            "{review.comment}"
                        </p>
                        <div className="mt-auto flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-primary text-xl">
                                {review.name.charAt(0)}
                            </div>
                            <div>
                                <span className="font-bold text-lg block leading-none mb-1">{review.name}</span>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Member Verified</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
            <SectionHeading subtitle="Inside the forge. High intensity. High impact. No shortcuts.">
                Studio Archives
            </SectionHeading>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {GALLERY_IMAGES.map((img, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`rounded-[2rem] overflow-hidden group aspect-square border border-white/5 ${index === 1 ? 'md:row-span-2 md:aspect-auto' : ''}`}
                    >
                        <img 
                            src={img} 
                            alt={`Archive ${index}`} 
                            className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700" 
                        />
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 px-6 bg-white/[0.01]">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
                <span className="text-primary font-black uppercase tracking-[0.4em] text-xs">Knowledge Base</span>
                <h2 className="text-5xl font-bold mt-4 font-display">Common <span className="text-primary italic">Queries</span></h2>
            </div>
            <div className="space-y-6">
                {FAQS.map((faq, index) => (
                    <details key={index} className="group glass-card rounded-3xl transition-all duration-300 open:shadow-xl open:border-primary/20">
                        <summary className="p-8 cursor-pointer flex justify-between items-center list-none outline-none select-none">
                            <span className="text-xl font-bold group-open:text-primary transition-colors pr-8 leading-tight">{faq.question}</span>
                            <div className="bg-white/5 p-2 rounded-full group-open:bg-primary group-open:text-black transition-all">
                                <ChevronRight size={24} className="group-open:rotate-90 transition-transform" />
                            </div>
                        </summary>
                        <div className="px-8 pb-8 text-gray-400 text-lg leading-relaxed border-t border-white/5 pt-8 mx-8">
                            {faq.answer}
                        </div>
                    </details>
                ))}
            </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-12 font-display italic italic-primary">Establish <br /><span className="not-italic text-white">Contact</span></h2>
            <div className="space-y-10">
              <div className="flex gap-8 items-start group">
                <div className="w-16 h-16 rounded-[1.25rem] glass-card flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-black transition-all duration-500">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-2">Location HQ</h4>
                  <p className="text-xl text-gray-100 font-bold leading-tight">
                    {GYM_DETAILS.location}
                  </p>
                </div>
              </div>
              <div className="flex gap-8 items-start group">
                <div className="w-16 h-16 rounded-[1.25rem] glass-card flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-black transition-all duration-500">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-2">Inquiry Line</h4>
                  <p className="text-xl text-gray-100 font-bold leading-tight">{GYM_DETAILS.phone}</p>
                </div>
              </div>
              <div className="flex gap-8 items-start group">
                <div className="w-16 h-16 rounded-[1.25rem] glass-card flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-black transition-all duration-500">
                  <Clock size={28} />
                </div>
                <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm font-bold">
                  {GYM_DETAILS.hours.map(h => (
                    <div key={h.day} className="contents">
                      <span className="text-gray-500 uppercase tracking-tighter text-[10px]">{h.day}</span>
                      <span className="text-white text-right">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
             initial={{ opacity: 0, x: 40 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="relative pt-12 md:pt-0"
          >
              <div className="absolute -inset-10 bg-primary/20 blur-[100px] opacity-30 rounded-full" />
              <div className="h-[500px] md:h-[600px] rounded-[3.5rem] overflow-hidden glass-card relative border border-white/10 shadow-2xl">
                <iframe 
                    title="Map Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11598.665476313337!2d5.1583!3d7.2882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10478ffa8d810a95%3A0xc3f6ae705ca6567c!2sDeeper%20Life%20Bible%20Church%20Akure!5e0!3m2!1sen!2sng!4v1715000000000!5m2!1sen!2sng" 
                    className="w-full h-full grayscale invert opacity-60 contrast-125 saturate-0"
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <div className="absolute bottom-8 left-8 right-8 glass-card p-6 rounded-2xl border-l-4 border-primary">
                    <p className="text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-1">Status</p>
                    <p className="text-white font-bold uppercase tracking-tighter">Verified Facility in Akure</p>
                </div>
              </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 bg-bg-dark border-t border-white/5 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 p-4 opacity-5 pointer-events-none">
            <Dumbbell size={400} className="text-white" />
        </div>
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
                <div className="text-4xl md:text-5xl font-display font-black text-primary tracking-tighter italic">
                    FITNESS <span className="not-italic text-white">BLOCK.</span>
                </div>
                <div className="flex gap-6">
                    <a href="#" className="w-14 h-14 glass-card rounded-2xl flex items-center justify-center hover:bg-primary hover:text-black transition-all group active:scale-95">
                        <Facebook size={22} />
                    </a>
                    <a href="#" className="w-14 h-14 glass-card rounded-2xl flex items-center justify-center hover:bg-primary hover:text-black transition-all group active:scale-95">
                        <Instagram size={22} />
                    </a>
                    <a href="#" className="w-14 h-14 glass-card rounded-2xl flex items-center justify-center hover:bg-primary hover:text-black transition-all group active:scale-95">
                        <Twitter size={22} />
                    </a>
                </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/5 pt-20 mb-20 text-center md:text-left">
                <div>
                    <h5 className="font-black mb-8 text-primary uppercase tracking-[0.4em] text-[10px]">Directory</h5>
                    <ul className="space-y-4 text-gray-500 font-bold">
                        <li><a href="#" className="hover:text-white transition-colors">Top of Page</a></li>
                        <li><a href="#services" className="hover:text-white transition-colors">Training Services</a></li>
                        <li><a href="#plans" className="hover:text-white transition-colors">Access Passes</a></li>
                        <li><a href="#trainers" className="hover:text-white transition-colors">Coaching Team</a></li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-black mb-8 text-primary uppercase tracking-[0.4em] text-[10px]">Resources</h5>
                    <ul className="space-y-4 text-gray-500 font-bold">
                        <li><a href="#" className="hover:text-white transition-colors">Member Guide</a></li>
                        <li><a href="#contact" className="hover:text-white transition-colors">Get Support</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Nutrition Lab</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Legal Brief</a></li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-black mb-8 text-primary uppercase tracking-[0.4em] text-[10px]">Facility</h5>
                    <ul className="space-y-4 text-gray-500 font-bold">
                        <li>Akure HQ</li>
                        <li>Deeper Life Grounds</li>
                        <li>Ondo State, NG</li>
                        <li>08:00 - 22:00 Daily</li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-black mb-8 text-primary uppercase tracking-[0.4em] text-[10px]">Intelligence</h5>
                    <p className="text-gray-500 text-sm mb-6 leading-relaxed font-bold">Join our athlete network for exclusive performance insight.</p>
                    <div className="flex glass-card rounded-2xl p-1 pl-4 border border-white/5">
                        <input type="email" placeholder="email@block.com" className="bg-transparent border-none outline-none text-xs font-bold w-full text-white placeholder:text-gray-700" />
                        <button className="bg-primary text-black p-3 rounded-xl font-black text-[10px] uppercase tracking-widest px-5 hover:scale-105 transition-transform">SUBSCRIBE</button>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-gray-700 border-t border-white/5 pt-12">
                <div>© {new Date().getFullYear()} FITNESS BLOCK AKURE. SITE ENGINEERED BY PERFORMANCE LABS.</div>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                    <a href="#" className="hover:text-primary transition-colors">Terms</a>
                    <a href="#" className="hover:text-primary transition-colors">Cookies</a>
                </div>
            </div>
        </div>
      </footer>

      {/* Floating WhatsApp Persistence */}
      <motion.a
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9, rotate: -5 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
        href={GYM_DETAILS.whatsappUrl}
        target="_blank" rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-[100] w-20 h-20 bg-[#25D366] text-white rounded-[1.75rem] flex items-center justify-center shadow-[0_10px_40px_rgba(37,211,102,0.5)] transition-all cursor-pointer group"
        aria-label="Direct WhatsApp Line"
      >
        <MessageCircle size={36} className="fill-white/10" />
        <span className="absolute -top-3 -left-3 bg-primary text-black font-black text-[8px] px-2 py-1 rounded-md uppercase tracking-widest animate-bounce shadow-lg">Chat Now</span>
      </motion.a>
    </div>
  );
}
