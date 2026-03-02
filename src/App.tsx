/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Leaf, 
  ShieldCheck, 
  Sprout, 
  Award, 
  Globe, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  MessageCircle,
  ChevronRight,
  Star,
  Droplets,
  Heart,
  FlaskConical,
  Trees
} from "lucide-react";
import { SectionHeading } from "./components/SectionHeading";
import { Card } from "./components/Card";

export default function App() {
  const whatsappUrl = "https://wa.me/08036483048";

  return (
    <div className="min-h-screen font-sans">
      {/* Sticky Order Now for Mobile */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <a 
          href={whatsappUrl}
          className="bg-emerald-700 text-white p-4 rounded-full shadow-lg flex items-center justify-center hover:bg-emerald-800 transition-colors"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>

      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col">
        <nav className="absolute top-0 w-full z-20 px-6 py-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center shadow-lg">
              <Leaf className="text-emerald-900 w-7 h-7" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-white font-serif text-lg leading-tight">Power of Nature</h1>
              <p className="text-gold-500 text-xs tracking-widest uppercase">Herbal Wellness</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-white hover:text-gold-500 transition-colors hidden md:block">Our Story</a>
            <a href="#products" className="text-white hover:text-gold-500 transition-colors hidden md:block">Products</a>
            <a 
              href={whatsappUrl}
              className="bg-gold-500 text-emerald-900 px-6 py-2 rounded-full font-semibold hover:bg-white transition-all shadow-lg"
            >
              Order Now
            </a>
          </div>
        </nav>

        <div className="relative flex-grow flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://picsum.photos/seed/lush-forest/1920/1080" 
              alt="Lush Green Nature" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-emerald-900/80 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-gold-500 font-mono tracking-[0.3em] uppercase mb-6 text-sm md:text-base">
                Healing Through the Roots
              </p>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-tight">
                Welcome to Power of Nature. <br />
                <span className="italic text-gold-500">Natural Power.</span>
              </h2>
              <p className="text-emerald-100 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
                Welcome to Power of Nature, your destination for authentic herbal solutions, Nigeria. We provide organic, effective remedies that harmonize traditional wisdom with modern wellness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href={whatsappUrl}
                  className="bg-gold-500 text-emerald-900 px-10 py-4 rounded-full text-lg font-bold hover:bg-white transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
                <a 
                  href="#about"
                  className="border border-white/30 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all"
                >
                  Our Philosophy
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Vision & Mission Section */}
      <section id="about" className="py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold-600 font-semibold tracking-widest uppercase text-sm">Our Essence</span>
              <h2 className="text-4xl md:text-5xl font-serif text-emerald-900 mt-4 mb-8">Vision & Mission</h2>
              <p className="text-emerald-800 text-lg mb-8 leading-relaxed italic border-l-4 border-gold-500 pl-6">
                "To be a globally recognized leader in herbal wellness, providing pure and potent natural remedies that empower individuals to achieve holistic health without compromise."
              </p>
              <div className="space-y-6">
                {[
                  "100% Organic and ethically sourced ingredients",
                  "Traditional remedies backed by modern research",
                  "Sustainable harvesting and production practices",
                  "Empowering communities through natural health education"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-emerald-100 p-1 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    </div>
                    <p className="text-emerald-900 font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/herbal-tea-cup/800/800" 
                  alt="Hand holding herbal tea" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl max-w-xs hidden md:block border border-emerald-50">
                <p className="text-emerald-900 font-serif text-xl mb-2">Nature's Purest Gift</p>
                <p className="text-emerald-600 text-sm">Every product is crafted with respect for the earth and your well-being.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Distinction Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="The Power of Nature" 
            subtitle="Why our herbal solutions are trusted by thousands for their purity and effectiveness."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Sprout, title: "Organic Sourcing", desc: "We only use herbs grown in pristine, chemical-free environments." },
              { icon: ShieldCheck, title: "Quality Assured", desc: "Every batch undergoes rigorous testing for purity and potency." },
              { icon: Heart, title: "Holistic Healing", desc: "Remedies designed to treat the root cause, not just symptoms." },
              { icon: Trees, title: "Sustainable Ethics", desc: "We give back to nature through reforestation and ethical harvesting." },
              { icon: Award, title: "Expert Formulation", desc: "Crafted by experienced herbalists with deep botanical knowledge." },
              { icon: Star, title: "Premium Quality", desc: "Only the finest parts of the plant are used in our extracts." },
              { icon: FlaskConical, title: "Modern Science", desc: "Traditional wisdom validated by contemporary laboratory standards." },
              { icon: Globe, title: "Global Reach", desc: "Shipping our natural power to wellness seekers worldwide." },
              { icon: Droplets, title: "Pure Extraction", desc: "Cold-press and steam distillation methods to preserve essence." }
            ].map((item, i) => (
              <Card key={i} className="group">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-700 transition-colors">
                  <item.icon className="w-7 h-7 text-emerald-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-serif text-emerald-900 mb-3">{item.title}</h3>
                <p className="text-emerald-700 leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-emerald-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionHeading 
            title="Our Herbal Philosophy" 
            subtitle="A commitment to purity, potency, and the preservation of ancient botanical wisdom."
            light
          />
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <h3 className="text-2xl font-serif text-gold-500 mb-6 flex items-center gap-3">
                  <Leaf className="w-6 h-6" />
                  Traditional Wisdom
                </h3>
                <ul className="space-y-4 text-emerald-100">
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Time-tested <strong className="text-white">botanical formulas</strong> passed down through generations.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Deep understanding of plant synergy and seasonal harvesting.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Focus on <strong className="text-white">preventative wellness</strong> and long-term vitality.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Respect for the chemical and physical properties of every herb.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <h3 className="text-2xl font-serif text-gold-500 mb-6 flex items-center gap-3">
                  <FlaskConical className="w-6 h-6" />
                  Modern Standards
                </h3>
                <ul className="space-y-4 text-emerald-100">
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span><strong className="text-white">Lab Tested:</strong> Guaranteed free from heavy metals and pesticides.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span><strong className="text-white">Standardized:</strong> Consistent active ingredient levels in every dose.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0" />
                    <span>Eco-friendly packaging and carbon-neutral distribution.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="relative p-1 bg-gradient-to-br from-gold-500 to-emerald-700 rounded-3xl">
                <div className="bg-emerald-900 rounded-[calc(1.5rem-1px)] p-10">
                  <h4 className="text-3xl font-serif text-white mb-6">The Essence of Life</h4>
                  <p className="text-emerald-100 text-lg leading-relaxed mb-8">
                    We believe that nature holds the key to all human ailments. Our mission is to unlock that potential through careful extraction and respectful formulation, bringing the power of the earth directly to you.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-white/5 rounded-xl">
                      <p className="text-gold-500 text-3xl font-serif mb-1">100%</p>
                      <p className="text-xs uppercase tracking-widest">Natural</p>
                    </div>
                    <div className="text-center p-4 bg-white/5 rounded-xl">
                      <p className="text-gold-500 text-3xl font-serif mb-1">Pure</p>
                      <p className="text-xs uppercase tracking-widest">Potency</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Our Natural Collections" 
            subtitle="Explore our range of premium herbal products, carefully curated for your specific wellness needs."
          />
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Pure Extracts */}
            <Card className="flex flex-col h-full border-t-4 border-t-gold-500">
              <div className="mb-6">
                <span className="bg-emerald-50 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Concentrated Power</span>
              </div>
              <h3 className="text-2xl font-serif text-emerald-900 mb-4">Pure Extracts</h3>
              <p className="text-emerald-700 mb-8 text-sm">Highly potent oils and tinctures designed for maximum absorption and rapid effect.</p>
              
              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Key Products</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Essential Herbal Oils</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Concentrated Tinctures</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Root & Bark Elixirs</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Botanical Infusions</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Benefit</h4>
                  <p className="text-sm text-emerald-700 italic">Rapid acting formulas for acute wellness support and targeted healing.</p>
                </div>
              </div>
              <a href={whatsappUrl} className="mt-8 text-emerald-700 font-bold flex items-center gap-2 hover:text-gold-600 transition-colors">
                Order Now <ChevronRight className="w-4 h-4" />
              </a>
            </Card>

            {/* Wellness Blends */}
            <Card className="flex flex-col h-full border-t-4 border-t-emerald-700">
              <div className="mb-6">
                <span className="bg-emerald-50 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Daily Vitality</span>
              </div>
              <h3 className="text-2xl font-serif text-emerald-900 mb-4">Wellness Blends</h3>
              <p className="text-emerald-700 mb-8 text-sm">Balanced herbal teas and capsules for daily maintenance and long-term health.</p>
              
              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Features</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Immune Support Teas</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Vitality Capsules</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Detoxification Blends</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Certifications</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 100% Organic Certified</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Non-GMO Verified</li>
                  </ul>
                </div>
              </div>
              <a href={whatsappUrl} className="mt-8 text-emerald-700 font-bold flex items-center gap-2 hover:text-gold-600 transition-colors">
                Order Now <ChevronRight className="w-4 h-4" />
              </a>
            </Card>

            {/* Natural Skincare */}
            <Card className="flex flex-col h-full border-t-4 border-t-emerald-900">
              <div className="mb-6">
                <span className="bg-emerald-50 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">External Healing</span>
              </div>
              <h3 className="text-2xl font-serif text-emerald-900 mb-4">Natural Skincare</h3>
              <p className="text-emerald-700 mb-8 text-sm">Healing salves, balms, and lotions crafted with soothing botanical ingredients.</p>
              
              <div className="space-y-6 flex-grow">
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Features</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Botanical Salves</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Healing Skin Balms</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Organic Body Lotions</li>
                    <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gold-500 rounded-full" /> Herbal Face Serums</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-emerald-900 font-bold text-sm uppercase tracking-widest mb-3">Quality</h4>
                  <ul className="space-y-2 text-sm text-emerald-800">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Paraben Free</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Cruelty Free</li>
                  </ul>
                </div>
              </div>
              <a href={whatsappUrl} className="mt-8 text-emerald-700 font-bold flex items-center gap-2 hover:text-gold-600 transition-colors">
                Order Now <ChevronRight className="w-4 h-4" />
              </a>
            </Card>
          </div>
        </div>
      </section>

      {/* Global Recognition Section */}
      <section className="py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <SectionHeading 
            title="Trusted Worldwide" 
            subtitle="Our commitment to quality has earned us recognition from wellness communities across the globe."
          />
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-12 rounded-3xl shadow-xl border border-gold-500/20">
              <div className="flex justify-center mb-8">
                <Award className="w-20 h-20 text-gold-500" />
              </div>
              <h3 className="text-3xl font-serif text-emerald-900 mb-6">Quality Certification</h3>
              <p className="text-xl text-emerald-700 mb-10 leading-relaxed">
                Every Power of Nature product is certified for <strong className="text-emerald-900">Purity, Potency, and Ethical Sourcing</strong>, ensuring you receive only the best that nature has to offer.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 text-left">
                <div className="p-6 bg-emerald-50 rounded-2xl">
                  <h4 className="font-bold text-emerald-900 mb-3">Sourcing Standards</h4>
                  <ul className="text-sm text-emerald-700 space-y-2">
                    <li>• Wild-Harvested Herbs</li>
                    <li>• Certified Organic Farms</li>
                    <li>• Fair Trade Partnerships</li>
                  </ul>
                </div>
                <div className="p-6 bg-emerald-50 rounded-2xl">
                  <h4 className="font-bold text-emerald-900 mb-3">Production Standards</h4>
                  <ul className="text-sm text-emerald-700 space-y-2">
                    <li>• GMP Certified Facility</li>
                    <li>• Third-Party Lab Tested</li>
                    <li>• Small-Batch Production</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions & Contact Footer */}
      <footer className="bg-emerald-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-16 mb-20">
            {/* Eligibility */}
            <div>
              <h3 className="text-2xl font-serif text-gold-500 mb-8">Our Promise</h3>
              <ul className="space-y-4 text-emerald-100">
                <li className="flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-gold-500" />
                  <span>100% Natural Ingredients</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold-500" />
                  <span>No Synthetic Additives</span>
                </li>
                <li className="flex items-center gap-3">
                  <Sprout className="w-5 h-5 text-gold-500" />
                  <span>Ethically Sourced & Sustainable</span>
                </li>
              </ul>
            </div>

            {/* Application & Payment */}
            <div>
              <h3 className="text-2xl font-serif text-gold-500 mb-8">How to Order</h3>
              <p className="text-emerald-100 mb-6">Contact us via WhatsApp for product inquiries and orders.</p>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-gold-500" />
                  <span className="font-mono">08036483048</span>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs uppercase tracking-widest text-emerald-400 mb-2">Payment Details</p>
                  <p className="text-sm font-bold">OPay</p>
                  <p className="text-sm">Power of Nature Herbal</p>
                  <p className="text-lg font-mono text-gold-500">8036483048</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-serif text-gold-500 mb-8">Visit Us</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-gold-500 shrink-0" />
                  <p className="text-emerald-100">Ilorin, Kwara State, Nigeria</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-gold-500 shrink-0" />
                  <p className="text-emerald-100">08036483048</p>
                </div>
                <a 
                  href={whatsappUrl}
                  className="inline-flex items-center gap-2 bg-gold-500 text-emerald-900 px-8 py-3 rounded-full font-bold hover:bg-white transition-all"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center">
                <Leaf className="text-emerald-900 w-6 h-6" />
              </div>
              <p className="font-serif text-xl">Power of Nature Herbal Wellness</p>
            </div>
            <p className="text-emerald-400 text-sm mb-2">Healing Through the Roots</p>
            <p className="text-emerald-500 text-xs">
              &copy; {new Date().getFullYear()} Power of Nature. Authentic Herbal Solutions. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
