/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Plus, 
  Menu, 
  X, 
  Search, 
  Globe, 
  ArrowRight, 
  Sparkles,
  Zap,
  Shield,
  Layers,
  Settings,
  Sun,
  Moon,
  Filter,
  ArrowUpDown,
  Star,
  ChevronLeft,
  Send,
  User,
  Heart,
  Trash2,
  ShoppingBag,
  Instagram,
  Twitter,
  Linkedin,
  Github,
  ArrowUp
} from 'lucide-react';
import { getGadgetRecommendation } from './services/geminiService';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// --- Types ---
interface Review {
  id: string;
  rating: number;
  comment: string;
  author: string;
  date: string;
}

interface Gadget {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  specs: string[];
  description: string;
  reviews: Review[];
}

// --- Data ---
const GADGETS: Gadget[] = [
  {
    id: '1',
    name: 'NeuralHUD V4',
    category: 'Display',
    price: '$899',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
    specs: ['4K Holographic', 'AR Navigation', 'Night Vision'],
    description: 'The definitive holographic interface for modern performance vehicles. Projects real-time telemetry and atmospheric data onto your line of sight without obscuring the track ahead.',
    reviews: [
      { id: 'r1', rating: 5, comment: 'Crystal clear even in direct sunlight. Absolute game changer.', author: 'Marco R.', date: '2026-04-10' }
    ]
  },
  {
    id: '2',
    name: 'AuraDrive AI',
    category: 'Computer',
    price: '$2,499',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800',
    specs: ['L3 Autonomy', 'Real-time Telemetry', 'OTA Updates'],
    description: 'A dedicated automotive neural engine capable of processing terabytes of environmental data per second. Features a modular core architecture that integrates seamlessly with existing car ECUs.',
    reviews: []
  },
  {
    id: '3',
    name: 'FluxCharge Pro',
    category: 'Power',
    price: '$450',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800',
    specs: ['800V Support', 'Liquid Cooled', 'Smart Grid Sync'],
    description: 'High-density power management system designed for both hybrid and full EV conversions. Minimizes thermal throttling while maintaining peak amperage distribution.',
    reviews: []
  },
  {
    id: '4',
    name: 'LumeMatrix Elite',
    category: 'Lighting',
    price: '$1,200',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
    specs: ['Adaptive Laser', '8K Resolution', 'Crystal Lens'],
    description: 'Intelligent lighting array that carves through darkness with microscopic precision. Automatically dims sections to prevent blinding oncoming traffic while keeping the periphery illuminated.',
    reviews: []
  },
  {
    id: '5',
    name: 'SonicShell X',
    category: 'Audio',
    price: '$3,200',
    image: 'https://images.unsplash.com/photo-1549239120-2721335bc20c?auto=format&fit=crop&q=80&w=800',
    specs: ['32-Ch Spatial', 'Active Noise Kill', 'Beryllium Drivers'],
    description: 'An acoustic sanctuary. Uses phase-shifting algorithms to cancel out road resonance and engine vibration, delivering a studio-grade listening experience in any cockpit.',
    reviews: []
  },
  {
    id: '6',
    name: 'GhostTrack Pro',
    category: 'Security',
    price: '$299',
    image: 'https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?auto=format&fit=crop&q=80&w=800',
    specs: ['Stealth GPS', 'Remote Shutdown', 'Satellite Link'],
    description: 'Invisible security for high-value assets. Satellite-linked tracking that remains active even in deep structures or areas with zero cellular signal.',
    reviews: []
  },
  {
    id: '7',
    name: 'GravitySuspension v8',
    category: 'Chassis',
    price: '$6,800',
    image: 'https://images.unsplash.com/photo-1486496572940-2bb2341fdbdf?auto=format&fit=crop&q=80&w=800',
    specs: ['Active Aero Link', '0.1ms Response', 'Magnetic Fluid'],
    description: 'Revolutionary magnetic fluid suspension that predicts road surfaces using front-mounted LIDAR. Eliminates body roll and pitch during aggressive maneuvers.',
    reviews: []
  },
  {
    id: '8',
    name: 'NeuralKey Bio',
    category: 'Security',
    price: '$1,150',
    image: 'https://images.unsplash.com/photo-1559416523-140dd38edfa3?auto=format&fit=crop&q=80&w=800',
    specs: ['DNA Auth', 'Encrypted Proxy', 'No-Battery Core'],
    description: 'The ultimate biometric access tool. Uses molecular resonance for identity verification, rendering traditional signal-hacking methods completely obsolete.',
    reviews: []
  }
];

// --- Components ---

function Navbar({ 
  theme, 
  toggleTheme, 
  wishlistCount, 
  onOpenWishlist 
}: { 
  theme: 'light' | 'dark', 
  toggleTheme: () => void,
  wishlistCount: number,
  onOpenWishlist: () => void
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const menuItems = [
    { name: 'Home', href: '#hero' },
    { name: 'Hardware', href: '#hardware' },
    { name: 'Projects', href: '#projects' },
    { name: 'Intelligence', href: '#advisor' },
    { name: 'Support', href: '#footer' }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-8 flex justify-between items-center mix-blend-difference">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-[var(--color-xolio-accent)] rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
              <Globe className="text-black w-6 h-6" />
          </div>
          <span className="xolio-heading text-2xl tracking-tighter text-white">Wot-X.</span>
        </div>
        
        {/* Status Indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          <span className="technical-label opacity-40">Neural Link Active</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-12 text-[11px] font-bold uppercase tracking-[0.3em] text-white/70">
        {menuItems.map(item => (
          <a key={item.name} href={item.href} className="hover:text-[var(--color-xolio-accent)] transition-colors relative group">
            {item.name}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--color-xolio-accent)] transition-all group-hover:w-full" />
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4 text-white">
        <button 
          onClick={onOpenWishlist}
          className="relative p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all flex items-center justify-center group"
          title="View Wishlist"
        >
          <Heart className="w-5 h-5 transition-transform group-hover:scale-110" />
          {wishlistCount > 0 && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--color-xolio-accent)] text-black text-[10px] font-black rounded-full flex items-center justify-center border-2 border-black"
            >
              {wishlistCount}
            </motion.span>
          )}
        </button>
        <button 
          onClick={toggleTheme}
          className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all flex items-center justify-center group"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 transition-transform group-hover:rotate-90" /> : <Moon className="w-5 h-5 transition-transform group-hover:-rotate-12" />}
        </button>
        <button className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-[var(--color-xolio-accent)] border-b border-[var(--color-xolio-accent)] pb-1 hover:border-white hover:text-white transition-colors">Acquire Hardware</button>
        <button onClick={() => setIsOpen(!isOpen)} className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all z-[110]">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 bg-[var(--color-xolio-bg)] z-[105] flex flex-col p-12 lg:p-24"
          >
            <div className="flex flex-col lg:flex-row h-full">
              <div className="flex-1 flex flex-col justify-center">
                <div className="space-y-6">
                  {menuItems.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                    >
                      <a 
                        href={item.href} 
                        onClick={() => setIsOpen(false)}
                        className="xolio-heading text-6xl md:text-8xl hover:text-[var(--color-xolio-accent)] transition-colors inline-block leading-tight group"
                      >
                        <span className="mr-6 text-xl opacity-20 group-hover:opacity-100 transition-opacity">0{i + 1}</span>
                        {item.name}
                      </a>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="lg:w-1/3 flex flex-col justify-between pt-12 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-12">
                <div className="space-y-8">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-6">Internal Search</h4>
                    <div className={`flex items-center gap-4 border-b transition-colors py-2 ${searchFocused ? 'border-[var(--color-xolio-accent)]' : 'border-white/10'}`}>
                      <Search className="w-4 h-4 opacity-40" />
                      <input 
                        type="text" 
                        placeholder="Search Gadgets..." 
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setSearchFocused(false)}
                        className="bg-transparent border-none focus:outline-none text-sm w-full text-white"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-6">Contact Interface</h4>
                    <p className="text-white/60 text-sm leading-relaxed">
                      Engineering HQ: 42 Silicon Way<br />
                      Technical support available 24/7 via Neural Link.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 mt-auto pt-12">
                  {[Instagram, Twitter, Linkedin, Github].map((Icon, i) => (
                    <motion.a 
                      key={i}
                      href="#"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[var(--color-xolio-accent)] hover:text-black transition-all"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-6 pt-40 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4 mb-10">
             <div className="h-[1px] w-12 bg-[var(--color-xolio-accent)]" />
             <span className="technical-label text-[var(--color-xolio-accent)]">Evolve your performance</span>
          </div>
          <h1 className="xolio-heading text-6xl md:text-8xl leading-[0.8] mb-16 max-w-4xl">
            NEXT-GEN <br />
            <span className="text-transparent bg-clip-text bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center">AUTOMOTIVE</span> <br />
            EQUIPMENT.
          </h1>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-16 mt-20">
            <button className="xolio-btn group pr-14">
               Begin Integration
               <ArrowUpRight className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-7" />
            </button>
            <p className="text-[var(--color-xolio-text)]/40 text-lg max-w-sm leading-relaxed font-light">
              We engineer-grade hardware and intelligent synthesis that transforms high-performance vehicles into digital sanctuaries.
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-32 border-t border-white/5 pt-16"
          >
            {[
              { label: 'Neural Latency', value: '0.12ms' },
              { label: 'Integration Sync', value: '100%' },
              { label: 'Active Hardware', value: '2.4k+' },
              { label: 'Global Sat-Link', value: 'Active' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="technical-label mb-4">{stat.label}</div>
                <div className="text-3xl font-mono font-medium text-[var(--color-xolio-accent)]">{stat.value}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Background Decorative Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-xolio-accent)] opacity-[0.03] blur-[150px] -z-10 rounded-full" />
    </section>
  );
}

function MarqueeSection() {
  return (
    <div className="py-12 border-y border-[var(--color-xolio-border)] bg-[var(--color-xolio-alt)]">
      <div className="marquee">
        <div className="marquee-content gap-20 py-4 font-display font-black">
          {[...Array(10)].map((_, i) => (
             <React.Fragment key={i}>
                <span className="xolio-heading text-4xl opacity-20">High-Performance Gear</span>
                <Plus className="text-[var(--color-xolio-accent)] w-10 h-10" />
                <span className="xolio-heading text-4xl opacity-20">Advanced Telemetry</span>
                <Plus className="text-[var(--color-xolio-accent)] w-10 h-10" />
                <span className="xolio-heading text-4xl opacity-20">Precision Hardware</span>
                <Plus className="text-[var(--color-xolio-accent)] w-10 h-10" />
             </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

function ServiceGrid() {
  const services = [
    { title: 'ECU Interfacing', icon: Globe, desc: 'Seamless communication between hardware gadgets and your vehicle\'s core neural system.' },
    { title: 'Thermal Management', icon: Zap, desc: 'High-performance cooling solutions for sustained technical precision.' },
    { title: 'Network Security', icon: Shield, desc: 'End-to-end encryption for all satellite-linked and wireless gadgets.' },
    { title: 'Cockpit Aesthetics', icon: Layers, desc: 'Bridging the gap between raw hardware and premium driver ergonomics.' },
  ];

  return (
    <section id="projects" className="section-spacing">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
           <div className="max-w-xl">
              <div className="technical-label mb-8 text-[var(--color-xolio-accent)]">Engineering Precision</div>
              <h2 className="xolio-heading text-4xl md:text-5xl leading-[0.9]">Hardware Synthesis <br /> & Modular Integration.</h2>
           </div>
           <p className="text-[var(--color-xolio-text)]/40 max-w-xs text-sm leading-relaxed">
             Every component undergoes rigorous stress testing to meet professional automotive standards.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item, i) => (
            <motion.div 
               key={i}
               whileHover={{ y: -10 }}
               className="xolio-card flex flex-col justify-between min-h-[340px]"
            >
              <div className="w-14 h-14 bg-[var(--color-xolio-accent)]/5 rounded-2xl flex items-center justify-center text-[var(--color-xolio-accent)]">
                 <item.icon className="w-7 h-7" />
              </div>
              <div>
                 <h3 className="xolio-heading text-xl mb-6">{item.title}</h3>
                 <p className="text-[var(--color-xolio-text)]/40 text-[13px] leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioSection({ 
  onSelectProduct, 
  wishlist, 
  onToggleWishlist 
}: { 
  onSelectProduct: (id: string) => void,
  wishlist: string[],
  onToggleWishlist: (e: React.MouseEvent, id: string) => void
}) {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | 'none'>('none');

  const categories = ['All', ...new Set(GADGETS.map(g => g.category))];

  const filteredAndSortedGadgets = GADGETS
    .filter(g => (filter === 'All' || g.category === filter) && g.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === 'none') return 0;
      const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
      const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
      return sortOrder === 'asc' ? priceA - priceB : priceB - priceA;
    });

  return (
    <section id="hardware" className="section-spacing bg-[var(--color-xolio-alt)]">
       <div className="max-w-7xl mx-auto">
          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-20 gap-12">
             <h2 className="xolio-heading text-4xl md:text-5xl">Hardware Lab</h2>
             
             <div className="flex flex-wrap items-center gap-6 w-full xl:w-auto">
                {/* Search Bar */}
                <div className="flex items-center gap-4 bg-[var(--color-xolio-card)] px-6 py-3 rounded-2xl border border-[var(--color-xolio-border)] focus-within:border-[var(--color-xolio-accent)] transition-all flex-1 min-w-[280px]">
                   <Search className="w-4 h-4 opacity-30" />
                   <input 
                    type="text" 
                    placeholder="Search Lab Systems..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent text-[11px] uppercase font-bold tracking-widest focus:outline-none w-full"
                   />
                </div>

                {/* Filter UI */}
                <div className="flex items-center gap-3 bg-[var(--color-xolio-card)] p-3 rounded-2xl border border-[var(--color-xolio-border)]">
                   <Filter className="w-4 h-4 ml-2 opacity-30" />
                   <select 
                     value={filter}
                     onChange={(e) => setFilter(e.target.value)}
                     className="bg-transparent text-[11px] uppercase font-bold tracking-widest focus:outline-none pr-6 cursor-pointer"
                   >
                      {categories.map(cat => (
                        <option key={cat} value={cat} className="bg-[var(--color-xolio-card)] text-black dark:text-white">{cat}</option>
                      ))}
                   </select>
                </div>

                {/* Sort UI */}
                <button 
                  onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                  className="flex items-center gap-2 bg-[var(--color-xolio-card)] px-4 py-2 rounded-full border border-[var(--color-xolio-border)] hover:border-[var(--color-xolio-accent)] transition-colors"
                >
                   <ArrowUpDown className="w-4 h-4 opacity-40" />
                   <span className="text-[10px] uppercase font-bold tracking-widest">
                     Price: {sortOrder === 'none' ? 'Default' : sortOrder === 'asc' ? 'Low to High' : 'High to Low'}
                   </span>
                </button>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredAndSortedGadgets.map((gadget, i) => (
                <motion.div 
                   key={gadget.id}
                   layout
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.9 }}
                   transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                   className="group cursor-pointer"
                   onClick={() => onSelectProduct(gadget.id)}
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-[40px] mb-8 relative">
                     <img 
                       src={gadget.image} 
                       alt={gadget.name} 
                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                       referrerPolicy="no-referrer"
                     />
                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <button 
                          onClick={(e) => onToggleWishlist(e, gadget.id)}
                          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${wishlist.includes(gadget.id) ? 'bg-red-500 text-white' : 'bg-white text-black hover:bg-[var(--color-xolio-accent)]'}`}
                        >
                           <Heart className={`w-6 h-6 ${wishlist.includes(gadget.id) ? 'fill-current' : ''}`} />
                        </button>
                        <div className="w-14 h-14 bg-[var(--color-xolio-accent)] rounded-full flex items-center justify-center text-black">
                           <ArrowUpRight className="w-6 h-6" />
                        </div>
                     </div>
                  </div>
                  <div className="flex justify-between items-start">
                     <div>
                        <h3 className="xolio-heading text-2xl mb-2">{gadget.name}</h3>
                        <p className="text-[var(--color-xolio-text)]/40 text-[10px] uppercase font-bold tracking-widest">{gadget.category}</p>
                     </div>
                     <span className="font-display font-medium text-[var(--color-xolio-accent)]">{gadget.price}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
       </div>
    </section>
  );
}

function AIAdvisor() {
  const [query, setQuery] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    setResponse(null);
    const result = await getGadgetRecommendation(query, { make, model });
    setResponse(result);
    setLoading(false);
  };

  return (
    <section id="advisor" className="section-spacing">
      <div className="max-w-4xl mx-auto xolio-card bg-[var(--color-xolio-card)] border-[var(--color-xolio-accent)]/10 p-16">
         <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
               <div className="text-[var(--color-xolio-accent)] mb-8">
                  <Sparkles className="w-12 h-12" />
               </div>
               <h2 className="xolio-heading text-4xl leading-tight mb-6">Diagnostic Hub</h2>
               <div className="flex flex-col gap-4 mt-12">
                  <input 
                    type="text" 
                    placeholder="Make (e.g., Porsche)"
                    value={make}
                    onChange={(e) => setMake(e.target.value)}
                    className="bg-white/5 border border-white/5 rounded-2xl px-5 py-3 technical-label focus:outline-none focus:border-[var(--color-xolio-accent)]/30"
                  />
                  <input 
                    type="text" 
                    placeholder="Model (e.g., 911)"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="bg-white/5 border border-white/5 rounded-2xl px-5 py-3 technical-label focus:outline-none focus:border-[var(--color-xolio-accent)]/30"
                  />
               </div>
               <p className="technical-label mt-12 opacity-30">Neural Engine v8.2</p>
            </div>
            
             <div className="md:w-2/3">
               <form onSubmit={handleAsk} className="relative mb-12">
                  <textarea 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Describe your vision or technical requirement..."
                    className="w-full bg-[var(--color-xolio-bg)] border border-[var(--color-xolio-border)] rounded-3xl p-8 text-[var(--color-xolio-text)] text-[15px] min-h-[180px] focus:outline-none focus:border-[var(--color-xolio-accent)] transition-all resize-none leading-relaxed"
                  />
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="absolute bottom-6 right-6 p-4 bg-[var(--color-xolio-accent)] text-black rounded-xl hover:scale-110 transition-transform disabled:opacity-50"
                  >
                    {loading ? <Settings className="w-6 h-6 animate-spin" /> : <ArrowRight className="w-6 h-6" />}
                  </button>
               </form>

               <AnimatePresence>
                  {response && (
                    <motion.div 
                      key="res"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[var(--color-xolio-text)] opacity-80 text-sm leading-relaxed p-8 bg-[var(--color-xolio-bg)] rounded-2xl border border-[var(--color-xolio-border)] ai-advisor-response"
                    >
                       <ReactMarkdown remarkPlugins={[remarkGfm]}>
                         {response}
                       </ReactMarkdown>
                    </motion.div>
                  )}
               </AnimatePresence>
            </div>
         </div>
      </div>
    </section>
  );
}

function ContactBanner() {
  return (
    <section className="section-spacing bg-[var(--color-xolio-accent)] text-black text-center relative overflow-hidden">
       <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="xolio-heading text-5xl md:text-7xl mb-16 mix-blend-multiply">Upgrade <br /> your cockpit <br /> today.</h2>
          <button className="px-14 py-7 bg-black text-white xolio-heading text-xs tracking-widest rounded-2xl hover:scale-105 transition-transform shadow-2xl">
             Inquire Hardware
          </button>
       </div>
       {/* Background Text */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 xolio-heading text-[12rem] md:text-[20rem] opacity-[0.04] pointer-events-none select-none">
          WOT-X
       </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="footer" className="py-24 px-6 border-t border-[var(--color-xolio-border)] flex flex-col items-center gap-16 bg-[var(--color-xolio-card)]">
       <div className="flex items-center gap-2">
         <span className="xolio-heading text-4xl tracking-tighter">Wot-X.</span>
       </div>
       <nav className="flex flex-wrap justify-center gap-12 text-black dark:text-white">
          <a href="#" className="technical-label hover:text-[var(--color-xolio-accent)] transition-colors">Instagram</a>
          <a href="#" className="technical-label hover:text-[var(--color-xolio-accent)] transition-colors">LinkedIn</a>
          <a href="#" className="technical-label hover:text-[var(--color-xolio-accent)] transition-colors">Twitter</a>
          <a href="#" className="technical-label hover:text-[var(--color-xolio-accent)] transition-colors">Github</a>
       </nav>
       <div className="technical-label opacity-30 text-center max-w-sm leading-loose">
         &copy; 2026. Built with Engineering Precision & Creative Clarity. All Rights Reserved.
       </div>
    </footer>
  );
}

function ProductDetail({ 
  productId, 
  onBack, 
  wishlist, 
  onToggleWishlist 
}: { 
  productId: string, 
  onBack: () => void,
  wishlist: string[],
  onToggleWishlist: (e: React.MouseEvent, id: string) => void
}) {
  const gadget = GADGETS.find(g => g.id === productId);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [localReviews, setLocalReviews] = useState<Review[]>(gadget?.reviews || []);

  if (!gadget) return null;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    const newReview: Review = {
      id: Date.now().toString(),
      rating,
      comment,
      author: 'Wot-X User',
      date: new Date().toISOString().split('T')[0]
    };
    setLocalReviews([newReview, ...localReviews]);
    setComment('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen pt-40 px-6 pb-20"
    >
      <div className="max-w-7xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 technical-label mb-16 opacity-40 hover:opacity-100 transition-opacity">
           <ChevronLeft className="w-4 h-4" /> Go Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
           <div>
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden sticky top-40 shadow-2xl shadow-black/20">
                 <img src={gadget.image} alt={gadget.name} className="w-full h-full object-cover" />
              </div>
           </div>

           <div className="flex flex-col">
              <div className="technical-label mb-8 text-[var(--color-xolio-accent)]">{gadget.category}</div>
              <h1 className="xolio-heading text-5xl md:text-6xl leading-none mb-10">{gadget.name}</h1>
              <p className="text-3xl font-display font-medium text-[var(--color-xolio-accent)] mb-14">{gadget.price}</p>
              
              <div className="xolio-card border-none bg-[var(--color-xolio-text)]/5 mb-14 p-12">
                 <h3 className="technical-label mb-6 text-[var(--color-xolio-text)]/60">Technical Specifications</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {gadget.specs.map(s => (
                       <div key={s} className="flex items-center gap-3 text-[13px] font-mono opacity-50">
                          <Plus className="w-3 h-3 text-[var(--color-xolio-accent)]" /> {s}
                       </div>
                    ))}
                 </div>
              </div>

              <div className="text-[var(--color-xolio-text)]/60 mb-20 leading-loose text-[15px] font-light">
                 {gadget.description}
              </div>

              <div className="flex gap-4">
                <button className="xolio-btn flex-1 flex items-center justify-center gap-4 group">
                   Acquire Technical Lead <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
                <button 
                  onClick={(e) => onToggleWishlist(e, gadget.id)}
                  className={`p-6 rounded-full border transition-all ${wishlist.includes(gadget.id) ? 'bg-red-500 border-red-500 text-white' : 'border-[var(--color-xolio-border)] hover:border-[var(--color-xolio-accent)] text-[var(--color-xolio-text)]'}`}
                >
                  <Heart className={`w-6 h-6 ${wishlist.includes(gadget.id) ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="mt-24 pt-24 border-t border-[var(--color-xolio-border)]">
                 <h3 className="xolio-heading text-4xl mb-16">Operational Reports</h3>
                 
                 <form onSubmit={handleSubmitReview} className="mb-20">
                    <div className="flex gap-2 mb-6">
                       {[1, 2, 3, 4, 5].map((star) => (
                          <button 
                            key={star} 
                            type="button"
                            onClick={() => setRating(star)}
                            className={`${rating >= star ? 'text-[var(--color-xolio-accent)]' : 'text-white/10'} transition-colors`}
                          >
                             <Star className="w-6 h-6 fill-current" />
                          </button>
                       ))}
                    </div>
                    <div className="relative">
                       <textarea 
                         value={comment}
                         onChange={(e) => setComment(e.target.value)}
                         placeholder="Submit technical performance report..."
                         className="w-full bg-[var(--color-xolio-text)]/5 border border-[var(--color-xolio-border)] rounded-3xl p-8 text-[15px] min-h-[140px] focus:outline-none focus:border-[var(--color-xolio-accent)]/30 resize-none leading-relaxed"
                       />
                       <button className="absolute bottom-6 right-6 p-4 bg-[var(--color-xolio-accent)] text-black rounded-2xl shadow-xl">
                          <Send className="w-5 h-5" />
                       </button>
                    </div>
                 </form>

                 <div className="space-y-10">
                    {localReviews.length === 0 ? (
                       <p className="technical-label opacity-20 italic">No operational data recorded yet.</p>
                    ) : localReviews.map(r => (
                       <div key={r.id} className="p-8 bg-white/5 rounded-[2rem] border border-white/5">
                          <div className="flex justify-between items-center mb-6">
                             <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[var(--color-xolio-accent)]/10 rounded-xl flex items-center justify-center">
                                   <User className="w-5 h-5 text-[var(--color-xolio-accent)]" />
                                </div>
                                <span className="technical-label text-[var(--color-xolio-text)]/40">{r.author}</span>
                             </div>
                             <div className="flex gap-1">
                                {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-3 h-3 text-[var(--color-xolio-accent)] fill-current" />)}
                             </div>
                          </div>
                          <p className="text-[15px] text-[var(--color-xolio-text)]/60 mb-4 leading-relaxed font-light">{r.comment}</p>
                          <span className="font-mono text-[9px] opacity-20 uppercase tracking-widest">{r.date}</span>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}

function WishlistDrawer({ 
  isOpen, 
  onClose, 
  wishlist, 
  onRemove,
  onSelectProduct
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  wishlist: string[],
  onRemove: (e: React.MouseEvent, id: string) => void,
  onSelectProduct: (id: string) => void
}) {
  const items = GADGETS.filter(g => wishlist.includes(g.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-[100] backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[var(--color-xolio-bg)] z-[101] p-12 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-12">
               <h2 className="xolio-heading text-2xl">Hardware Wishlist</h2>
               <button onClick={onClose} className="p-2 opacity-50 hover:opacity-100">
                  <X className="w-6 h-6" />
               </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 opacity-20">
                 <ShoppingBag className="w-16 h-16 mb-6" />
                 <p className="xolio-heading text-sm">No hardware saved.</p>
              </div>
            ) : (
              <div className="space-y-6">
                 {items.map(gadget => (
                   <motion.div 
                    layout
                    key={gadget.id} 
                    className="flex gap-6 p-4 bg-[var(--color-xolio-text)]/5 rounded-2xl group border border-transparent hover:border-[var(--color-xolio-accent)] transition-all cursor-pointer"
                    onClick={() => {
                      onSelectProduct(gadget.id);
                      onClose();
                    }}
                   >
                      <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                         <img src={gadget.image} alt={gadget.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                         <div>
                            <h4 className="xolio-heading text-sm">{gadget.name}</h4>
                            <p className="text-[10px] opacity-40 uppercase font-bold tracking-widest">{gadget.category}</p>
                         </div>
                         <div className="flex justify-between items-center">
                            <span className="text-xs font-display text-[var(--color-xolio-accent)]">{gadget.price}</span>
                            <button 
                              onClick={(e) => onRemove(e, gadget.id)}
                              className="p-2 opacity-0 group-hover:opacity-100 text-red-500 hover:scale-110 transition-all"
                            >
                               <Trash2 className="w-4 h-4" />
                            </button>
                         </div>
                      </div>
                   </motion.div>
                 ))}
              </div>
            )}

            {items.length > 0 && (
               <button className="xolio-btn w-full mt-12">
                  Initialize Batch Acquisition
               </button>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      if (window.pageYOffset > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 left-8 w-12 h-12 bg-[var(--color-xolio-accent)] text-black rounded-xl z-50 flex items-center justify-center hover:scale-110 transition-transform shadow-2xl"
          title="Back to top"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('wotx-wishlist');
    if (saved) setWishlist(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('wotx-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleWishlist = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      <WishlistDrawer 
        isOpen={isWishlistOpen} 
        onClose={() => setIsWishlistOpen(false)} 
        wishlist={wishlist}
        onRemove={toggleWishlist}
        onSelectProduct={setSelectedProductId}
      />

      <BackToTop />

      <main>
        <AnimatePresence mode="wait">
          {!selectedProductId ? (
            <motion.div 
               key="main"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
            >
              <Hero />
              <MarqueeSection />
              <ServiceGrid />
              <PortfolioSection 
                onSelectProduct={setSelectedProductId} 
                wishlist={wishlist}
                onToggleWishlist={toggleWishlist}
              />
              <AIAdvisor />
              <ContactBanner />
            </motion.div>
          ) : (
            <motion.div 
               key="detail"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
            >
              <ProductDetail 
                 productId={selectedProductId} 
                 onBack={() => setSelectedProductId(null)} 
                 wishlist={wishlist}
                 onToggleWishlist={toggleWishlist}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
