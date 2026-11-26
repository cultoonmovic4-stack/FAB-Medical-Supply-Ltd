import React from 'react';
import { Link } from 'react-router-dom';

// Authentic project photography
import mulagoHospitalImg from '../assets/new images/mulago hospital.jpg';
import labsImg from '../assets/medical laboratory.jpg';
import healthCentresImg from '../assets/who-we-serve-medcare.jpg';
import ngosImg from '../assets/ngos.jpg';
import patientsImg from '../assets/who-we-serve-patient.jpg';

const SECTORS = [
  {
    num: '01',
    title: 'Hospitals & Referral Centres',
    summary: 'Complete departmental equipment for national, regional, and private hospitals.',
    bullets: ['Imaging & ICU systems', 'Operating theatre equipment', 'Ward beds & sterilization'],
    image: mulagoHospitalImg,
    alt: 'Mulago National Referral Hospital in Uganda',
  },
  {
    num: '02',
    title: 'Diagnostic Laboratories',
    summary: 'Precision instruments and reagents for clinical and reference laboratories.',
    bullets: ['Diagnostic analyzers', 'Microscopes & centrifuges', 'Biosafety cabinets & reagents'],
    image: labsImg,
    alt: 'Clinical diagnostic laboratory with microscope',
  },
  {
    num: '03',
    title: 'Health Centres & Clinics',
    summary: 'Reliable outpatient and maternal care equipment for community clinics.',
    bullets: ['Examination couches', 'Blood pressure monitors', 'Delivery beds & autoclaves'],
    image: healthCentresImg,
    alt: 'Community health centre in Uganda',
  },
  {
    num: '04',
    title: 'NGOs & Health Programs',
    summary: 'Procurement and nationwide delivery for public health programs.',
    bullets: ['Outreach equipment', 'Test kits & consumables', 'Regional dispatch'],
    image: ngosImg,
    alt: 'NGO public health outreach in Uganda',
  },
  {
    num: '05',
    title: 'Individual Patients',
    summary: 'Home-care and mobility equipment for safe recovery at home.',
    bullets: ['Wheelchairs', 'Home-care beds', 'BP monitors & oxygen concentrators'],
    image: patientsImg,
    alt: 'Individual patient home care in Uganda',
  },
];

/* =========================================================================
   SECTION 4: WHO WE SERVE — HORIZONTAL ROWS (Title | Equipment | Photo)
   ========================================================================= */
export function CompleteHealthcareEcosystemScene() {
  return (
    <section
      className="bg-[#F8FAFC] border-b border-slate-200 py-20 sm:py-28"
      aria-labelledby="who-we-serve-heading"
    >
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center space-x-3">
              <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#21409A]">
                Who We Serve
              </span>
            </div>
            <h2
              id="who-we-serve-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111827] tracking-[0.01em] leading-[1.22] [word-spacing:0.06em]"
            >
              Supporting Healthcare <span className="text-[#21409A]">Across Uganda.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              to="/who-we-serve"
              className="px-7 py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-sm font-semibold tracking-wide transition-colors"
            >
              Explore Who We Serve &rarr;
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-sm font-semibold tracking-wide transition-colors"
            >
              Request Quotation
            </Link>
          </div>
        </div>

        {/* Horizontal Sector Rows */}
        <div className="border-t border-slate-300 divide-y divide-slate-200">
          {SECTORS.map((sector) => (
            <div
              key={sector.num}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Zone 1: Number, Title & Summary */}
              <div className="lg:col-span-4 space-y-2.5">
                <span className="text-xs font-mono font-black text-[#ED1C24] block">
                  {sector.num}
                </span>
                <h3 className="text-2xl font-bold text-[#111827] tracking-[0.015em] [word-spacing:0.08em] leading-snug">
                  {sector.title}
                </h3>
                <p className="text-[15px] text-slate-600 leading-[1.8] tracking-[0.01em] [word-spacing:0.04em]">
                  {sector.summary}
                </p>
              </div>

              {/* Zone 2: Short Equipment Bullets */}
              <div className="lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10 space-y-4">
                <ul className="list-disc pl-5 space-y-2 text-[15px] text-[#1F2937] leading-[1.75] tracking-[0.01em] [word-spacing:0.04em]">
                  {sector.bullets.map((b, i) => (
                    <li key={i} className="pl-1">
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/who-we-serve"
                  className="inline-flex items-center space-x-1.5 text-sm font-semibold text-[#21409A] hover:text-[#ED1C24] transition-colors"
                >
                  <span>Explore</span>
                  <span>&rarr;</span>
                </Link>
              </div>

              {/* Zone 3: Sector Photograph */}
              <div className="lg:col-span-3">
                <Link
                  to="/who-we-serve"
                  className="block w-full aspect-[16/10] bg-white border border-slate-200 overflow-hidden group"
                >
                  <img
                    src={sector.image}
                    alt={sector.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomeSection4Test() {
  return (
    <div className="min-h-screen bg-white text-[#111827] antialiased">
      <CompleteHealthcareEcosystemScene />
    </div>
  );
}
