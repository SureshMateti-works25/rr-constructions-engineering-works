import React, { useState } from 'react';
import { Landmark, ShieldCheck, Award, CheckCircle, ChevronDown } from 'lucide-react';
import { PARTNERS_DATA } from '../data/builderData';

export const Partners: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const bankPartners = PARTNERS_DATA.filter((p) => p.type === 'Bank & Finance');
  const qualityPartners = PARTNERS_DATA.filter((p) => p.type === 'Quality & Standard');

  return (
    <section id="partners" className="py-8 sm:py-12 bg-slate-50 relative border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Expand / Collapse Trigger Header */}
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="w-full text-center lg:text-left p-6 sm:p-8 rounded-2xl bg-white hover:bg-orange-50/30 border border-slate-200 hover:border-orange-300 transition-all cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 shadow-xs"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl mx-auto lg:mx-0">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#EA580C] bg-orange-50 px-3.5 py-1 rounded-full border border-orange-200">
                Institutional Trust &amp; Approvals
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2545] tracking-tight">
                Banking Partners &amp; Hyderabad Accreditations
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Pre-approved by leading national banks for express 48-hour loan sanctioning with zero title ambiguity. Fully compliant with Telangana TS-bPASS and GHMC norms.
              </p>
            </div>

            <div className="flex items-center justify-center lg:justify-end shrink-0">
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-50 border border-orange-200 shadow-xs group-hover:border-orange-400 transition-colors">
                <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
                  {isExpanded ? 'Hide Partners' : 'View Partners & Approvals'}
                </span>
                <span className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isExpanded ? 'rotate-180 bg-orange-500 text-white' : 'bg-orange-50 text-orange-600 group-hover:bg-orange-100'
                }`}>
                  <ChevronDown className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </button>

        {/* Expandable Partners & Accreditations Content */}
        {isExpanded && (
          <div className="mt-10 animate-in fade-in slide-in-from-top-3 duration-300">

        {/* Banking Partners */}
        <div className="space-y-6 mb-12">
          <div className="flex items-center gap-2">
            <Landmark className="w-5 h-5 text-[#EA580C]" />
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
              Pre-Approved Banking &amp; Home Loan Partners
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bankPartners.map((bank, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#EA580C] transition-all space-y-2 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans font-bold text-base text-slate-900">
                    {bank.name}
                  </span>
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-xs text-slate-600">
                  {bank.tagline}
                </p>
                <div className="pt-2 text-[10px] text-[#EA580C] font-mono font-bold">
                  {bank.badge}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality & Standards Accreditations */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#EA580C]" />
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
              Quality Certifications &amp; Professional Memberships
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {qualityPartners.map((partner, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#EA580C] transition-all space-y-2 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans font-bold text-base text-slate-900">
                    {partner.name}
                  </span>
                  <Award className="w-4 h-4 text-[#EA580C]" />
                </div>
                <p className="text-xs text-slate-600">
                  {partner.tagline}
                </p>
                <div className="pt-2 text-[10px] text-slate-500 font-mono font-medium">
                  {partner.badge}
                </div>
              </div>
            ))}
          </div>
        </div>
          </div>
        )}

      </div>
    </section>
  );
};
