import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sprout, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  ExternalLink, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Check, 
  Briefcase 
} from 'lucide-react';

// Component Imports
import HeroSection from './components/HeroSection';
import TrustIndicators from './components/TrustIndicators';
import ProductCatalog from './components/ProductCatalog';
import WhyChooseUs from './components/WhyChooseUs';
import ExportMarkets from './components/ExportMarkets';
import ExportProcess from './components/ExportProcess';
import CertificatesSection from './components/CertificatesSection';
import AboutCompany from './components/AboutCompany';
import Testimonials from './components/Testimonials';
import BuyerInquiryForm from './components/BuyerInquiryForm';
import FAQSection from './components/FAQSection';
import InquiryTracker from './components/InquiryTracker';
import Footer from './components/Footer';

// Types
import { Inquiry } from './types';

// Mock/Initial high-quality inquiries to make the tracking board populated on first load
const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-1782294101',
    name: 'Yousef Mohammed',
    companyName: 'Mirza Foodstuffs Est.',
    country: 'Saudi Arabia',
    email: 'yousef@mirzafoods.com',
    whatsApp: '+966-50-994321',
    productRequired: 'Premium Export Potatoes',
    quantityRequired: '28 Metric Tons (2x40 Ft Reefer)',
    message: 'We require Diamant variety potato sorted above 45mm, packed in 25kg red leno mesh bags with proforma invoice CIF Dammam Port standard.',
    status: 'Processing',
    notes: 'SGS pre-shipment sampling completed. Curing in progress at Munshiganj Pack-house. Container booking confirmed for July 2.',
    timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'inq-1782294205',
    name: 'Nigel Chong',
    companyName: 'Lian He Imports Pte Ltd',
    country: 'Singapore',
    email: 'chong@lianhe.sg',
    whatsApp: '+65-9831-2911',
    productRequired: 'Fiery Fresh Green Chilli',
    quantityRequired: '1.5 Metric Tons',
    message: 'Air Cargo shipment daily of 1.5 tons required at Changi. Looking for pesticide residue report (MRL certified strictly for Singapore standards).',
    status: 'Quoted',
    notes: 'Quotation sent. GSP Certificate of Origin drafted. Waiting on buyer L/C confirmation copy.',
    timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'inq-1782294310',
    name: 'Al-Jamil Sourcing Desk',
    companyName: 'Al-Jamil Markets LLC',
    country: 'Qatar',
    email: 'source@aljamil.qa',
    whatsApp: '+974-4422-9011',
    productRequired: 'Fresh Pointed Gourd (Potal)',
    quantityRequired: '4 Metric Tons',
    message: 'Air delivery to Hamad International Hub. Need premium green gourd sorting.',
    status: 'Pending',
    notes: 'Inquiry logged. Sourcing coordinator contacting the Rajshahi packaging desk for live pricing.',
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString()
  }
];

export default function App() {
  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('as_corp_inquiries');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_INQUIRIES;
      }
    }
    return INITIAL_INQUIRIES;
  });

  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState('');
  const [scrolled, setScrolled] = useState(false);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('as_corp_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  // Dynamic header bar transparency on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddInquiry = (newInquiry: Inquiry) => {
    setInquiries(prev => [newInquiry, ...prev]);
  };

  const handleUpdateInquiryStatus = (id: string, newStatus: Inquiry['status'], notes?: string) => {
    setInquiries(prev => prev.map(inq => {
      if (inq.id === id) {
        return { ...inq, status: newStatus, notes };
      }
      return inq;
    }));
  };

  const handleClearAllInquiries = () => {
    if (window.confirm('Reset inquiries to default demonstration sample list?')) {
      setInquiries(INITIAL_INQUIRIES);
    }
  };

  const handleSelectProductForQuote = (productName: string) => {
    setSelectedProductForQuote(productName);
    // Smooth scroll to Inquiry section
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const handleFloatWhatsApp = () => {
    const url = 'https://wa.me/8801700000000?text=' + encodeURIComponent('Hello Bangladesh AS Corporation! Sourcing fresh agriculture export inquiry.');
    window.open(url, '_blank', 'noreferrer,noopener');
  };

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
      isDarkMode ? 'bg-[#020617] text-slate-400' : 'bg-slate-50 text-slate-700'
    }`}>
      
      {/* Sticky Header Nav */}
      <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled 
          ? (isDarkMode ? 'bg-slate-950/90 border-b border-slate-900 backdrop-blur-md shadow-lg' : 'bg-white/90 border-b border-slate-200 backdrop-blur-md shadow-sm')
          : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-6 py-4 max-w-7xl flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/10">
              <Sprout className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </div>
            <div>
              <span className={`text-base font-bold tracking-tight block uppercase ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Bangladesh AS Corporation
              </span>
              <span className="text-[9px] tracking-wider text-emerald-500 uppercase font-bold block font-mono">
                Govt. Certified Exporter
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold">
            <a href="#catalog" className={`hover:text-emerald-500 transition ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Products</a>
            <a href="#why" className={`hover:text-emerald-500 transition ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Why Partner</a>
            <a href="#markets" className={`hover:text-emerald-500 transition ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Export Routes</a>
            <a href="#certificates" className={`hover:text-emerald-500 transition ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Credentials</a>
            <a href="#about" className={`hover:text-emerald-500 transition ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Our Facility</a>
            <a href="#tracker" className="text-amber-500 hover:text-white transition flex items-center gap-1 bg-amber-500/5 px-2.5 py-1 rounded border border-amber-500/10 font-mono">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
              <span>Pipeline Tracker</span>
            </a>
          </nav>

          {/* Controls Panel */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isDarkMode ? 'border-slate-800 bg-slate-900 text-amber-400 hover:text-white' : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark luxury Theme"}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Direct RFQ Action Button */}
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-semibold text-xs transition duration-200 shadow-md cursor-pointer block"
            >
              Request Quote
            </a>
          </div>

          {/* Mobile Actions Panel */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg border cursor-pointer ${
                isDarkMode ? 'border-slate-800 bg-slate-900 text-amber-400' : 'border-slate-200 bg-white text-slate-500'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className={`p-2 rounded-lg border cursor-pointer ${
                isDarkMode ? 'border-slate-800 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-950'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`lg:hidden border-t border-slate-900/60 pb-6 px-6 ${
                isDarkMode ? 'bg-slate-950 text-slate-300 border-slate-900' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              <div className="flex flex-col gap-4 pt-4 text-sm font-semibold">
                <a href="#catalog" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-500 py-1 border-b border-slate-900/10">Products</a>
                <a href="#why" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-500 py-1 border-b border-slate-900/10">Why Partner</a>
                <a href="#markets" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-500 py-1 border-b border-slate-900/10">Export Routes</a>
                <a href="#certificates" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-500 py-1 border-b border-slate-900/10">Credentials</a>
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-500 py-1 border-b border-slate-900/10">Our Facility</a>
                <a href="#tracker" onClick={() => setMobileMenuOpen(false)} className="text-amber-500 py-1 font-mono flex items-center justify-between border-b border-slate-900/10">
                  <span>Pipeline Tracker</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
                </a>
                
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white rounded-xl text-xs font-bold block"
                >
                  Send RFQ / Quotation Form
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Coordinate Content with precise layouts */}
      <main className="overflow-x-hidden">
        
        {/* HERO SECTION */}
        <HeroSection 
          onBrowseProducts={() => {
            const el = document.getElementById('catalog');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onRequestQuote={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* TRUST ACCREDITATION GRID */}
        <TrustIndicators />

        {/* PRODUCTS LIST CATALOGUE */}
        <ProductCatalog 
          onSelectProductForQuote={handleSelectProductForQuote}
        />

        {/* WHY CHOOSE US HIGHLIGHTS */}
        <WhyChooseUs />

        {/* CORE EXP MARKETS MAP */}
        <ExportMarkets />

        {/* 6-STEP LOGISTICS TIMELINE */}
        <ExportProcess />

        {/* CERTIFICATE SEAL RACKS */}
        <CertificatesSection />

        {/* ABOUT EXECUTIVE SHELF */}
        <AboutCompany />

        {/* TESTIMONIAL PANEL */}
        <Testimonials />

        {/* INTERACTIVE INQUIRY FORM */}
        <BuyerInquiryForm 
          preselectedProduct={selectedProductForQuote}
          onInquirySubmitted={handleAddInquiry}
        />

        {/* DYNAMIC PIPELINE TRACKING */}
        <InquiryTracker 
          inquiries={inquiries}
          onUpdateInquiryStatus={handleUpdateInquiryStatus}
          onClearAllInquiries={handleClearAllInquiries}
        />

        {/* ACCORDION FAQS */}
        <FAQSection />

      </main>

      {/* FOOTER + GOOGLE MAP EMBED */}
      <Footer />

      {/* Floating high conversion B2B WhatsApp button */}
      <button
        onClick={handleFloatWhatsApp}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 cursor-pointer shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 group flex items-center gap-2 font-sans font-bold text-xs"
        title="Chat live with agri-export executive"
      >
        <Phone className="w-5 h-5 animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out whitespace-nowrap">
          WhatsApp Export Support
        </span>
      </button>

    </div>
  );
}
