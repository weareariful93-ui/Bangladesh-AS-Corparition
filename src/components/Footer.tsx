import { Mail, Phone, MapPin, Globe, ExternalLink, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const handleWhatsAppChat = () => {
    const text = 'Hello Bangladesh AS Corporation! Sourcing inquiry for bulk fresh agricultural produce import.';
    const url = `https://wa.me/8801700000000?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noreferrer,noopener');
  };

  return (
    <footer id="footer" className="bg-black text-slate-400 font-sans border-t border-slate-900 scroll-mt-12 relative overflow-hidden">
      {/* Upper Footer section: Address Details and Google Map */}
      <div className="container mx-auto px-6 max-w-7xl pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xl font-bold tracking-tight text-white uppercase font-sans">
                Bangladesh AS Corporation
              </span>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Sourcing high dry-matter potatoes, pungent red onions, fiery green chillies, long bitter gourd, and HHW treated sweet mangoes from certified, pesticide-controlled Bangladesh farmlands directly.
            </p>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>House No. 42, Road No. 12, Uttara Commercial Area, Sector 5, Dhaka 1230, Bangladesh</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <a href="mailto:export@bangladeshascorp.com" className="hover:text-amber-400 transition">export@bangladeshascorp.com</a>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <button onClick={handleWhatsAppChat} className="hover:text-amber-400 text-left transition font-mono font-semibold text-emerald-400">
                  +880 1712-345678 (WhatsApp Support)
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-2">
              <a href="#" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition text-xs">LinkedIn</a>
              <a href="#" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition text-xs">Facebook</a>
              <a href="#" className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition text-xs">Twitter</a>
            </div>
          </div>

          {/* Links Column */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200 font-mono">
              Directory Navigation
            </h4>
            
            <ul className="space-y-2.5 text-xs">
              <li><a href="#hero" className="hover:text-white transition">Back To Top</a></li>
              <li><a href="#trust" className="hover:text-white transition">Credentials Verified</a></li>
              <li><a href="#catalog" className="hover:text-white transition">Browse Fresh Products</a></li>
              <li><a href="#why" className="hover:text-white transition">Why Sourcing Partners</a></li>
              <li><a href="#markets" className="hover:text-white transition">Global Delivery Ports</a></li>
              <li><a href="#process" className="hover:text-white transition">6-Step Sourcing Workflow</a></li>
              <li><a href="#certificates" className="hover:text-white transition">Government Registries</a></li>
              <li><a href="#tracker" className="hover:text-white transition font-bold text-amber-400">Inquiry Pipeline Tracker</a></li>
            </ul>
          </div>

          {/* Google Map Section */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-200 font-mono flex items-center justify-between">
              <span>Dhaka Headquarters Location</span>
              <span className="text-[10px] text-emerald-500 font-normal">Active Sourcing Hub</span>
            </h4>
            
            {/* Google map iframe wrapper */}
            <div className="w-full aspect-video rounded-2xl overflow-hidden border border-slate-900 bg-slate-950/80 relative">
              <iframe
                title="Bangladesh AS Corporation Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.2275727393437!2d90.4124967154316!3d23.738382395116773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b85c34533b3b%3A0xcf8241cd991fbcc4!2sMotijheel%2C%20Dhaka%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1652438902049!5m2!1sen!2sus"
                className="w-full h-full border-0 grayscale invert opacity-75 contrast-125"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            
            <p className="text-[10px] text-slate-500 leading-normal">
              Our packaging and cold pre-cooling facility resides 20km from Hazrat Shahjalal International Airport (DAC) representing optimized logistics clearances.
            </p>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="border-t border-slate-950 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-600">
          <p>© 2026 Bangladesh AS Corporation. All trade rights reserved.</p>
          <div className="flex items-center gap-1 text-emerald-500 font-semibold font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>EXPORT ERC REGISTRY NUMBER LOG: 260322******</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
