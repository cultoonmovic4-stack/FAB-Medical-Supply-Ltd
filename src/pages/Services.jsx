import React from 'react';
import { Link } from 'react-router-dom';

// Authentic clinical assets
import heroPhotoImg from '../assets/products/vital_signs_monitor_touch.webp';
import procurementImg from '../assets/service-procurement.jpg';
import marketingImg from '../assets/service-marketing.jpg';
import deliveryImg from '../assets/service-delivery.jpg';
import repairImg from '../assets/service-repair.jpg';

/**
 * Services Page — FAB Medical Supplies Ltd.
 * 
 * Strict architectural broadsheet layout:
 * 1. Hero: Minimalist 2-column broadsheet with punchy copy, hairline micro-workflow ledger, and framed clinical photo.
 * 2. Core Capabilities: 2x2 architectural grid with high-visibility solid interactive action buttons.
 * 3. Institutional Service Boundary: Hairline clarification ledger note.
 * (Redundant pre-footer contact block removed to prevent duplication of master footer).
 */
export default function Services() {
  const coreServices = [
    {
      num: '01',
      title: 'PROCUREMENT & IMPORTATION',
      tag: 'GLOBAL SOURCING',
      description:
        'Direct sourcing and regulatory importation of verified medical machinery, diagnostic instruments, and reagents from certified international manufacturers.',
      highlights: ['Authorized Global Manufacturers', 'Cold-Chain & Regulatory Compliance', 'Customs Clearance & Verification'],
      image: procurementImg,
      alt: 'International cargo container vessel and air freight representing medical supply importation',
      actionText: 'INQUIRE SOURCING',
      actionHref: `https://wa.me/256704757991?text=${encodeURIComponent(
        'Hello FAB Medical Supplies Ltd., I am inquiring about medical equipment procurement and importation.'
      )}`,
      isExternal: true,
    },
    {
      num: '02',
      title: 'MARKETING & SALES',
      tag: 'FACILITY DEPLOYMENT',
      description:
        'Comprehensive supply consultations, clinical product demonstrations, and competitive supply contracts for hospitals, health centres, and private clinics across Uganda.',
      highlights: ['Hospitals & Diagnostic Centres', 'Clinics & Specialized Practices', 'Practitioner Wholesale Access'],
      image: marketingImg,
      alt: 'Advanced patient monitors and clinical machinery supplied to healthcare facilities',
      actionText: 'VIEW PRODUCT CATALOG',
      actionHref: '/products',
      isExternal: false,
    },
    {
      num: '03',
      title: 'DELIVERY & LOGISTICS',
      tag: 'NATIONWIDE DISPATCH',
      description:
        'Secure, rapid transit and professional handling of sensitive diagnostic equipment, hospital furniture, and temperature-controlled medical consumables.',
      highlights: ['Kampala Same-Day Dispatch', 'Upcountry Secure Ground Transit', 'Sterile Shock-Proof Packaging'],
      image: deliveryImg,
      alt: 'FAB Medical Supplies logistics personnel handling medical delivery cargo',
      actionText: 'COORDINATE DELIVERY',
      actionHref: `https://wa.me/256704757991?text=${encodeURIComponent(
        'Hello FAB Medical Supplies Ltd., I need to arrange delivery for medical equipment and supplies.'
      )}`,
      isExternal: true,
    },
    {
      num: '04',
      title: 'SERVICING & REPAIR',
      tag: 'BIOMEDICAL SUPPORT',
      description:
        'Routine preventive maintenance, diagnostic testing, precision calibration, and genuine spare parts replacement dedicated to equipment supplied through our network.',
      highlights: ['Preventive Calibration', 'Biomedical Diagnostic Testing', 'Genuine Manufacturer Spares'],
      image: repairImg,
      alt: 'Biomedical engineer calibrating and repairing electronic medical device components',
      actionText: 'REQUEST SERVICING',
      actionHref: `https://wa.me/256704757991?text=${encodeURIComponent(
        'Hello FAB Medical Supplies Ltd., I am requesting servicing or technical maintenance for supplied equipment.'
      )}`,
      isExternal: true,
    },
  ];

  return (
    <div className="bg-white min-h-screen text-[#0F172A] selection:bg-[#21409A] selection:text-white">
      {/* ========================================================
          1. HERO: ARCHITECTURAL SHOWCASE (MATCHING ABOUT & HOME)
          ======================================================== */}
      <section
        className="bg-white border-b border-slate-200 py-10 sm:py-16 lg:py-24"
        aria-labelledby="services-hero-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 xl:gap-20 items-center">
            
            {/* Left Column (6 Cols): Typography & Solid Flat Action Buttons */}
            <div
              className="lg:col-span-6 space-y-5 sm:space-y-7"
              data-aos="fade-right"
              data-aos-duration="850"
            >
              <div className="flex items-center space-x-3">
                <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#21409A]">
                  SERVICES &bull; CLINICAL CAPABILITIES
                </span>
              </div>

              <h1
                id="services-hero-heading"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.22] sm:leading-[1.2]"
              >
                Clinical supply &amp; <br className="hidden sm:inline" />
                <span className="text-[#21409A]">technical support.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-[1.75] sm:leading-[1.85] max-w-xl">
                End-to-end medical supply chain solutions across Uganda—from international procurement and secure nationwide dispatch to ongoing biomedical maintenance and calibration.
              </p>

              {/* Flat Rectangular Action Buttons in a Clean Horizontal Row */}
              <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
                <a
                  href="#core-services-heading"
                  className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors inline-flex items-center justify-center space-x-1.5 sm:space-x-2 text-center truncate"
                >
                  <span>Our Services</span>
                  <span aria-hidden="true">&darr;</span>
                </a>
                <Link
                  to="/contact"
                  className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
                >
                  Request Quotation
                </Link>
              </div>
            </div>

            {/* Right Column (6 Cols): Clean Static Card */}
            <div
              className="lg:col-span-6"
              data-aos="fade-left"
              data-aos-duration="850"
            >
              <div className="w-full aspect-[16/10] bg-white border border-slate-200 overflow-hidden rounded-xs shadow-xs flex items-center justify-center p-4 sm:p-6">
                <img
                  src={heroPhotoImg}
                  alt="Widescreen touchscreen vital signs monitor supplied and serviced by FAB Medical Supplies Ltd."
                  width="720"
                  height="450"
                  fetchpriority="high"
                  decoding="async"
                  className="max-w-full max-h-full w-auto h-auto object-contain object-center"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          2. CORE FUNCTIONS: 2x2 ARCHITECTURAL BROADSHEET
          ======================================================== */}
      <section
        className="py-14 sm:py-18 lg:py-24 bg-white border-b border-slate-300"
        aria-labelledby="core-services-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Section Header */}
          <div
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12 border-b border-slate-200 pb-6 text-center md:text-left"
            data-aos="fade-up"
            data-aos-duration="750"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-center md:justify-start space-x-2 text-[11px] font-mono font-bold tracking-[0.22em] text-[#ED1C24] uppercase">
                <span className="w-2 h-2 rounded-full bg-[#ED1C24]" aria-hidden="true" />
                <span>CORE PILLARS</span>
              </div>
              <h2
                id="core-services-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0F172A] tracking-tight uppercase text-center md:text-left"
              >
                OUR SERVICES &amp; FUNCTIONS
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto md:mx-0 font-mono text-center md:text-right">
              // Direct supply chain, quality deployment, and operational maintenance for healthcare facilities.
            </p>
          </div>

          {/* 2x2 Architectural Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {coreServices.map((service, idx) => (
              <article
                key={service.num}
                className="border border-slate-300 bg-white hover:border-[#21409A] transition-colors duration-200 flex flex-col justify-between"
                data-aos="fade-up"
                data-aos-duration="850"
                data-aos-delay={idx * 100}
              >
                {/* Image Section with Technical Ratio & Corner Label */}
                <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-200">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    width="600"
                    height="338"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#0F172A]/90 text-white font-mono text-[9px] px-2.5 py-1 tracking-widest uppercase">
                    {service.tag}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/95 border border-slate-300 text-[#21409A] font-mono font-bold text-xs px-2.5 py-0.5">
                    {service.num}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-lg sm:text-xl font-black font-mono tracking-tight text-[#0F172A] uppercase">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                      {service.description}
                    </p>

                    {/* Architectural Checklist Ledger */}
                    <div className="pt-2 border-t border-slate-100 space-y-1.5">
                      {service.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="flex items-center space-x-2 text-[11px] sm:text-xs text-slate-700 font-mono">
                          <span className="w-1.5 h-1.5 bg-[#ED1C24]" aria-hidden="true" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* High-Visibility Action Button */}
                  <div className="pt-2">
                    {service.isExternal ? (
                      <a
                        href={service.actionHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#21409A] hover:bg-[#172e70] text-white text-xs font-mono font-bold uppercase tracking-wider py-3 px-4 inline-flex items-center justify-between transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#21409A] focus:ring-offset-2"
                      >
                        <span>{service.actionText}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    ) : (
                      <Link
                        to={service.actionHref}
                        className="w-full bg-[#21409A] hover:bg-[#172e70] text-white text-xs font-mono font-bold uppercase tracking-wider py-3 px-4 inline-flex items-center justify-between transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#21409A] focus:ring-offset-2"
                      >
                        <span>{service.actionText}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          3. SERVICE BOUNDARY / OPERATIONAL DISCLAIMER
          ======================================================== */}
      <section
        className="py-10 bg-[#F8FAFC] border-b border-slate-300"
        aria-labelledby="service-boundary-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          <div
            className="border-l-4 border-[#ED1C24] border-y border-r border-slate-300 bg-white p-6 sm:p-7 shadow-sm"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-center lg:text-left">
              <div className="space-y-1.5">
                <div className="flex items-center justify-center lg:justify-start space-x-2 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#ED1C24]">
                  <span className="w-1.5 h-1.5 bg-[#ED1C24]" aria-hidden="true" />
                  <h3 id="service-boundary-heading">OPERATIONAL SCOPE &amp; BOUNDARY</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto lg:mx-0">
                  FAB Medical Supplies Ltd. operates as a certified medical equipment procurement and supply partner.
                  We do not manufacture equipment. Engineering servicing, calibration, and repair are dedicated exclusively
                  to equipment supplied through our authorized network.
                </p>
              </div>

              <div className="flex-shrink-0 w-full sm:w-auto flex justify-center lg:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center space-x-2 bg-[#0F172A] hover:bg-[#21409A] text-white text-xs font-mono font-bold uppercase tracking-wider px-6 py-3.5 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0F172A] w-full sm:w-auto text-center"
                >
                  <span>TECHNICAL INQUIRY</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
