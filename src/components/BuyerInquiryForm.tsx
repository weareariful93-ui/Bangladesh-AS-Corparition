import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Globe, Building, Scale, MessageSquare, Check, ArrowRight, Loader2, Send } from 'lucide-react';
import { EXPORT_PRODUCTS } from '../data';
import { Inquiry } from '../types';

interface BuyerInquiryFormProps {
  onInquirySubmitted: (newInquiry: Inquiry) => void;
  preselectedProduct: string;
}

export default function BuyerInquiryForm({ onInquirySubmitted, preselectedProduct }: BuyerInquiryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    country: '',
    email: '',
    whatsApp: '',
    productRequired: '',
    quantityRequired: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Sync preselected product if clicked from catalog
  useEffect(() => {
    if (preselectedProduct) {
      setFormData(prev => ({ ...prev, productRequired: preselectedProduct }));
    }
  }, [preselectedProduct]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.whatsApp || !formData.productRequired) {
      alert('Please fill out all required fields marked with *');
      return;
    }

    setLoading(true);

    // Simulate premium API processing delay
    setTimeout(() => {
      const newInquiry: Inquiry = {
        id: 'inq-' + Date.now(),
        name: formData.name,
        companyName: formData.companyName || 'Private Enterprise',
        country: formData.country || 'Global Sourcing',
        email: formData.email,
        whatsApp: formData.whatsApp,
        productRequired: formData.productRequired,
        quantityRequired: formData.quantityRequired || 'Under Inquiry Sizing',
        message: formData.message || 'No additional specifications requested.',
        status: 'Pending',
        timestamp: new Date().toISOString()
      };

      onInquirySubmitted(newInquiry);
      setLoading(false);
      setSubmitted(true);
      
      // Keep clear
      setFormData({
        name: '',
        companyName: '',
        country: '',
        email: '',
        whatsApp: '',
        productRequired: '',
        quantityRequired: '',
        message: ''
      });
    }, 1200);
  };

  const handleWhatsAppRedirect = () => {
    // Generate prefilled B2B WhatsApp link for instant conversion
    const phoneNum = '8801700000000'; // Sourced from local Bangladesh format.
    const text = `*B2B Sourcing Inquiry - Bangladesh AS Corporation*\n\n` +
                 `*Buyer Name:* ${formData.name || 'Overseas Client'}\n` +
                 `*Company:* ${formData.companyName || 'Verified Buyer'}\n` +
                 `*Country:* ${formData.country || 'International Hub'}\n` +
                 `*Product Requested:* ${formData.productRequired || 'Farms Fresh vegetables'}\n` +
                 `*Order Quantity:* ${formData.quantityRequired || 'LCL / Container Sizing'}\n` +
                 `*Additional Note:* ${formData.message || 'RFQ specifications standard PI requested.'}`;
    
    const url = `https://wa.me/${phoneNum}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noreferrer,noopener');
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative scroll-mt-12">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Sourcing Info details Column */}
          <div className="lg:col-span-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono">
              B2B Sourcing Counter
            </h2>
            <p className="mt-3 text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
              Request Sourcing Quotation (RFQ)
            </p>
            <p className="mt-4 text-slate-400 leading-relaxed text-sm">
              We process formal B2B requests with exact logistics specifications within 12 working hours. Complete the adjacent credentials or reach out directly to our live export directors.
            </p>

            <div className="mt-8 space-y-6 text-sm text-slate-300">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/30 border border-slate-900/40">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Commercial Sourcing Desk</h4>
                  <p className="text-slate-400 text-xs mt-1">export@bangladeshascorp.com</p>
                  <p className="text-slate-500 text-[11px] mt-0.5">24 hours reply window for corporate requests.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/30 border border-slate-900/40">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Live WhatsApp Sourcing Desk</h4>
                  <p className="text-emerald-400 text-xs mt-1 font-mono font-bold">+880 1712-345678</p>
                  <p className="text-slate-500 text-[11px] mt-0.5">For urgent air shipments of vegetables.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 flex-shrink-0">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Consignment Safety Gurantee</h4>
                  <p className="text-slate-400 text-xs mt-1">SGS Inspection, Phytosanitary Verification & custom cold chain standards enforced on every cargo transaction.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 md:p-8 relative">
              
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white tracking-wide">Inquiry Registered Successfully!</h3>
                    <p className="text-slate-400 text-sm mt-3 leading-relaxed max-w-md mx-auto">
                      Thank you for contacting Bangladesh AS Corporation. Your request has been logged. You can track this submission in our **Export Inquiry Tracking** dashboard down below.
                    </p>
                    
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button
                        onClick={handleWhatsAppRedirect}
                        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
                      >
                        Send to Export WhatsApp Support
                      </button>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-800 text-slate-300 hover:text-white transition text-xs font-semibold cursor-pointer"
                      >
                        Submit Another RFQ
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-xl font-bold text-white tracking-wide mb-6 border-b border-slate-900 pb-3">
                      B2B Sourcing Intent & Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2">
                          Buyer Full Name <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Mr. Sourcing Director"
                            className="w-full pl-4 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                          />
                        </div>
                      </div>

                      {/* Company */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2">
                          Company Name <span className="text-slate-600">(Optional)</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            placeholder="e.g. Al-Fayez General Trading"
                            className="w-full pl-4 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      {/* Country */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2">
                          Country of Import
                        </label>
                        <input
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          placeholder="e.g. Saudi Arabia / UAE"
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2">
                          Corporate Email <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. buyer@company.com"
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                        />
                      </div>

                      {/* WhatsApp */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2">
                          WhatsApp <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="whatsApp"
                          required
                          value={formData.whatsApp}
                          onChange={handleChange}
                          placeholder="e.g. +971-50-XXXXXXX"
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Product Selection */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2">
                          Product Sourcing Request <span className="text-rose-500">*</span>
                        </label>
                        <select
                          name="productRequired"
                          required
                          value={formData.productRequired}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-300 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                        >
                          <option value="">Select a Produce</option>
                          {EXPORT_PRODUCTS.map(product => (
                            <option key={product.id} value={product.name}>
                              {product.name} ({product.scientificName})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Quantity */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2">
                          Quantity Required (e.g. Tons)
                        </label>
                        <input
                          type="text"
                          name="quantityRequired"
                          value={formData.quantityRequired}
                          onChange={handleChange}
                          placeholder="e.g. 15 Metric Tons (1x20 Reefer)"
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono mb-2">
                        Grading, Packaging & Custom Requirements
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please detail requested dimensions, mesh bag/carton types, custom labels, and target port shipping incoterms (FOB/CIF)..."
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                      />
                    </div>

                    {/* Live indicator check */}
                    <p className="text-[10px] text-slate-500 leading-normal flex items-center gap-1.5 pt-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Submitting logs details onto the dynamic B2B Tracking portal instantly.</span>
                    </p>

                    {/* Submit Buttons */}
                    <div className="pt-4 flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full sm:flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-98 transition duration-200 cursor-pointer disabled:opacity-50"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Processing credentials...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Formal Inquiry</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                      
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
