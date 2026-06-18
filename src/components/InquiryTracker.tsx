import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Inquiry } from '../types';
import { FileSpreadsheet, Eye, UserCheck, ShieldAlert, ArrowUpDown, Filter, Search, Shield, RefreshCw } from 'lucide-react';

interface InquiryTrackerProps {
  inquiries: Inquiry[];
  onUpdateInquiryStatus: (id: string, newStatus: Inquiry['status'], notes?: string) => void;
  onClearAllInquiries: () => void;
}

export default function InquiryTracker({ inquiries, onUpdateInquiryStatus, onClearAllInquiries }: InquiryTrackerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [activeInquiryDetails, setActiveInquiryDetails] = useState<Inquiry | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [adminCode, setAdminCode] = useState('');
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);

  const handleUnlockAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock key for administrative showcase (e.g., ADMIN2026 or BD_EXPORT)
    if (adminCode.toUpperCase() === 'ADMIN2026' || adminCode === '1234') {
      setIsAdminUnlocked(true);
      setAdminCode('');
    } else {
      alert('Invalid showcase key. Enter "ADMIN2026" or "1234" to test administrative functions.');
    }
  };

  const handleExportCSV = () => {
    if (inquiries.length === 0) {
      alert('No inquiries logged to export.');
      return;
    }
    const headers = ['ID', 'Buyer Name', 'Company Name', 'Country', 'Email', 'WhatsApp', 'Product requested', 'Quantity', 'Status', 'Timestamp', 'Admin Notes'];
    const rows = inquiries.map(inq => [
      inq.id,
      `"${inq.name.replace(/"/g, '""')}"`,
      `"${inq.companyName.replace(/"/g, '""')}"`,
      inq.country,
      inq.email,
      inq.whatsApp,
      inq.productRequired,
      `"${inq.quantityRequired}"`,
      inq.status,
      inq.timestamp,
      `"${(inq.notes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Bangladesh_AS_Inquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredInquiries = inquiries.filter(inq => {
    const matchesSearch = inq.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          inq.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          inq.productRequired.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <section id="tracker" className="py-24 bg-slate-950 relative scroll-mt-12">
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-teal-500/5 opacity-10 pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>LOGISTICS PIPELINE MANAGEMENT</span>
            </h2>
            <p className="mt-2 text-3xl md:text-5xl font-sans font-bold text-white tracking-tight">
              Export Inquiry Tracking
            </p>
            <p className="mt-3 text-slate-400 max-w-xl">
              Track global agricultural leads. Buyers and operators can monitor current bids, dispatch statuses, and certificate generation logs below.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-slate-900 border border-slate-800 text-xs text-amber-400 hover:text-white hover:bg-slate-800 rounded-xl transition flex items-center gap-2 cursor-pointer font-sans"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Admin Unlock Portal if not unlocked */}
        {!isAdminUnlocked ? (
          <div className="max-w-md mx-auto p-6 rounded-2xl bg-slate-900/40 border border-slate-900 text-center mb-8">
            <Shield className="w-8 h-8 text-amber-400 mx-auto mb-3" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Unlock Administrative Inquiry Control</h4>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              Submit your RFQ in the form above first. To manage, update delivery states, and process status updates on those inquiries, unlock with key: <strong className="text-emerald-400">ADMIN2026</strong>.
            </p>
            
            <form onSubmit={handleUnlockAdmin} className="mt-4 flex gap-2">
              <input
                type="password"
                placeholder="Access key (e.g. ADMIN2026)"
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg text-slate-300 px-3 py-2 text-xs outline-none focus:border-amber-400 font-mono"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-500 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                Access Codes
              </button>
            </form>
          </div>
        ) : (
          <div className="mb-8 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex justify-between items-center max-w-4xl mx-auto text-xs text-emerald-400 font-mono">
            <span>✓ Administrative Controls Unlocked (Full simulation permissions)</span>
            <button
              onClick={() => setIsAdminUnlocked(false)}
              className="text-amber-400 hover:text-white transition cursor-pointer font-sans"
            >
              Lock admin views
            </button>
          </div>
        )}

        {/* Filters control bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
          <div className="md:col-span-8 relative">
            <input
              type="text"
              placeholder="Filter inquiries by buyer name, product category, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-900 rounded-xl text-slate-300 placeholder-slate-600 px-10 py-3 text-xs outline-none focus:border-emerald-500"
            />
            <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <div className="md:col-span-4 flex gap-2">
            <div className="flex-1 relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-slate-950 border border-slate-900 rounded-xl text-slate-300 px-4 py-3 text-xs outline-none appearance-none focus:border-emerald-500"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending Audit</option>
                <option value="Contacted">Contacted</option>
                <option value="Quoted">Quoted/PI Drafted</option>
                <option value="Processing">Pre-cooling Line</option>
                <option value="Closed">Closed Completed</option>
              </select>
            </div>
            
            {inquiries.length > 0 && isAdminUnlocked && (
              <button
                onClick={onClearAllInquiries}
                className="px-3 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white rounded-xl border border-rose-500/20 text-xs font-semibold cursor-pointer transition flex items-center gap-1"
                title="Reset simulation database"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Logs</span>
              </button>
            )}
          </div>
        </div>

        {/* Inquiry Table Board */}
        <div className="bg-slate-900/20 border border-slate-900 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-900 bg-slate-900/60 text-slate-400 font-mono uppercase tracking-wider text-[10px]">
                  <th className="p-4 font-semibold">Timestamp</th>
                  <th className="p-4 font-semibold">Buyer Credentials</th>
                  <th className="p-4 font-semibold">Target Product</th>
                  <th className="p-4 font-semibold">Quantity</th>
                  <th className="p-4 font-semibold">Logistics Status</th>
                  <th className="p-4 font-semibold text-center">Action</th>
                </tr>
              </thead>
              
              <tbody className="divide-y divide-slate-900/50">
                {filteredInquiries.map((inq) => {
                  let statusBg = 'bg-slate-800 text-slate-300';
                  switch(inq.status) {
                    case 'Pending': statusBg = 'bg-amber-500/10 text-amber-400 border border-amber-400/20'; break;
                    case 'Contacted': statusBg = 'bg-blue-500/10 text-blue-400 border border-blue-400/20'; break;
                    case 'Quoted': statusBg = 'bg-purple-500/10 text-purple-400 border border-purple-400/20'; break;
                    case 'Processing': statusBg = 'bg-sky-500/10 text-sky-400 border border-sky-400/20'; break;
                    case 'Closed': statusBg = 'bg-emerald-500/10 text-emerald-400 border border-emerald-400/20'; break;
                  }

                  return (
                    <tr key={inq.id} className="hover:bg-slate-900/10 transition">
                      <td className="p-4 font-mono text-slate-500">
                        {new Date(inq.timestamp).toLocaleString('en-US', { hour12: false, month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="p-4">
                        <div>
                          <span className="font-bold text-white text-sm block">{inq.name}</span>
                          <span className="text-slate-400 text-[11px] block">{inq.companyName} • <strong className="text-slate-500 font-normal">{inq.country}</strong></span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div>
                          <strong className="text-slate-200">{inq.productRequired}</strong>
                          <span className="text-slate-500 block text-[10px]">{inq.email}</span>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-slate-300">
                        {inq.quantityRequired || 'Under Sizing Plan'}
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${statusBg}`}>
                          {inq.status}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => {
                            setActiveInquiryDetails(inq);
                            setAdminNotes(inq.notes || '');
                          }}
                          className="px-3 py-1.5 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition cursor-pointer text-[10px] font-mono flex items-center gap-1 mx-auto"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Pipeline info</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredInquiries.length === 0 && (
            <div className="text-center py-12 text-slate-500 font-sans">
              <span className="text-sm">No historical inquiries logged under current criteria.</span>
              <p className="text-[11px] text-slate-600 mt-1">Submit an inquiry on our Buyer Form at the top to instantly view live logging outputs.</p>
            </div>
          )}
        </div>

        {/* Detailed Administrative updating Modal */}
        {activeInquiryDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-slate-950 border border-slate-850 rounded-2xl p-6 md:p-8 max-w-lg w-full relative">
              <button
                onClick={() => setActiveInquiryDetails(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-900 p-2 rounded-full border border-slate-800 transition cursor-pointer"
              >
                ✕
              </button>

              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">
                EXPOSITION PIPELINE DETAIL SPECIFICATIONS
              </span>
              <h3 className="text-xl font-bold text-white tracking-wide">
                Ref ID: {activeInquiryDetails.id}
              </h3>

              <div className="my-5 space-y-3.5 text-xs text-slate-300 bg-slate-900/40 border border-slate-900 p-4 rounded-xl">
                <div>
                  <span className="text-slate-500 font-mono block">Submitting Lead Name:</span>
                  <span className="text-sm font-bold text-white">{activeInquiryDetails.name} ({activeInquiryDetails.companyName})</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-500 font-mono block">WhatsApp Phone:</span>
                    <span className="text-slate-200">{activeInquiryDetails.whatsApp}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-mono block">Target product:</span>
                    <span className="text-slate-200 font-bold text-emerald-400">{activeInquiryDetails.productRequired}</span>
                  </div>
                </div>
                <div>
                  <span className="text-slate-500 font-mono block">Buyer message particulars:</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans bg-slate-950 p-2.5 rounded border border-slate-900 mt-1 italic">
                    "{activeInquiryDetails.message}"
                  </p>
                </div>
                {activeInquiryDetails.notes && (
                  <div>
                    <span className="text-amber-400 font-mono block">Coordinator Tracking Note:</span>
                    <p className="text-[11px] text-amber-300/90 font-sans">
                      {activeInquiryDetails.notes}
                    </p>
                  </div>
                )}
              </div>

              {/* Administrative Pipeline Controls (unlocked) */}
              {isAdminUnlocked ? (
                <div className="border-t border-slate-900 pt-4 mt-4 space-y-4">
                  <h4 className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase font-mono">
                    Administrative Action (Live updates)
                  </h4>
                  
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5">Update Cargo state:</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['Contacted', 'Quoted', 'Processing', 'Closed'] as const).map(state => (
                        <button
                          key={state}
                          onClick={() => onUpdateInquiryStatus(activeInquiryDetails.id, state, adminNotes)}
                          className="py-1.5 rounded bg-slate-900 hover:bg-emerald-600 hover:text-black border border-slate-800 text-[10px] font-mono text-slate-300 transition cursor-pointer"
                        >
                          Mark {state}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono text-slate-500 mb-1.5">Coordinator note log:</label>
                    <textarea
                      value={adminNotes}
                      onChange={(e) => setAdminNotes(e.target.value)}
                      placeholder="e.g. SGS Inspection scheduled for Munshiganj potatoes on June 22..."
                      className="w-full bg-slate-950 border border-slate-900 rounded-lg text-slate-300 text-xs px-3 py-2 outline-none focus:border-amber-400 font-sans"
                      rows={2}
                    />
                    <button
                      onClick={() => {
                        onUpdateInquiryStatus(activeInquiryDetails.id, activeInquiryDetails.status, adminNotes);
                        setActiveInquiryDetails(null);
                      }}
                      className="w-full mt-2 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-[10px] font-mono rounded cursor-pointer transition uppercase"
                    >
                      Save details & Notes
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-amber-500/5 rounded-xl border border-amber-500/10 text-[10px] text-slate-500 mt-4 leading-normal flex items-start gap-1.5 font-mono">
                  <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>Administrative actions such as updating cargo stage or entering custom inspection notes require unlocking administrative credentials above.</span>
                </div>
              )}

              <button
                onClick={() => setActiveInquiryDetails(null)}
                className="w-full mt-6 py-2 bg-slate-900 hover:bg-slate-800 text-slate-400 font-sans text-xs font-semibold rounded-xl cursor-pointer"
              >
                Return to pipeline listing
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
