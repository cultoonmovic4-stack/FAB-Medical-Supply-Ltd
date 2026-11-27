import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components';
import companyControlSuiteImg from '../assets/about/about-company-control-suite.webp';
import companyOperatingRoomImg from '../assets/about/about-company-operating-room.webp';
import companyWardInteriorImg from '../assets/about/about-company-ward-interior.webp';
import heroMicroscopeDeskImg from '../assets/about/about-hero-microscope.webp';
import serviceProcurementImg from '../assets/about/about-service-procurement.webp';
import serviceSalesImg from '../assets/about/about-service-sales.webp';
import serviceDeliveryImg from '../assets/about/about-service-delivery.webp';
import serviceRepairTechImg from '../assets/about/about-service-repair.webp';

const WHO_WE_ARE_PILLARS = [
  {
    num: '01',
    title: 'Direct Equipment Supply',
    desc: 'Sourcing verified diagnostic and surgical apparatus from world-leading manufacturers conforming to ISO and NDA guidelines.',
  },
  {
    num: '02',
    title: 'Secure National Logistics',
    desc: 'Ensuring uninterrupted, cold-chain compliant delivery of sensitive medical equipment and diagnostic reagents across Uganda.',
  },
  {
    num: '03',
    title: 'On-Site Engineering',
    desc: 'Comprehensive commissioning, preventative maintenance, rapid calibration, and responsive technical support from Bombo Road.',
  },
];

const CORPORATE_PILLARS = [
  {
    num: '01',
    tag: 'Clinical Suitability',
    title: 'Vetted Clinical Suitability',
    summary: 'Diagnostic and clinical systems selected for accuracy, durability, and straightforward daily operation by medical staff.',
    bullets: [
      'Conforming to ISO 13485 & Uganda NDA regulatory guidelines',
      'Evaluated for tropical power resilience and local hospital workloads',
      'Standardized interfaces to reduce clinical operating errors',
    ],
    image: heroMicroscopeDeskImg,
    alt: 'Scientific laboratory microscope desk with diagnostic research instruments',
  },
  {
    num: '02',
    tag: 'Supply Continuity',
    title: 'Uninterrupted Supply Continuity',
    summary: 'Reliable stock continuity for diagnostic reagents, test kits, and surgical consumables so clinical operations never stall.',
    bullets: [
      'Central warehousing on Bombo Road, Kampala',
      'Scheduled national delivery routes across all regions of Uganda',
      'Buffer inventory management for critical reagents and packs',
    ],
    image: companyControlSuiteImg,
    alt: 'Modern clinical diagnostic imaging and hybrid surgical control suite',
  },
  {
    num: '03',
    tag: 'Biomedical Care',
    title: 'Technical Accountability',
    summary: 'Post-handover preventative maintenance, calibration, and responsive biomedical repair dedicated to supplied equipment.',
    bullets: [
      'Factory-certified local biomedical engineers based in Kampala',
      'Rapid on-site emergency troubleshooting and calibration',
      'Original spare parts inventory and preventative service contracts',
    ],
    image: companyWardInteriorImg,
    alt: 'Hospital inpatient recovery ward room equipped with clinical beds',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    phase: 'Sourcing & Importation',
    title: 'Procurement & Supply',
    desc: 'Direct manufacturer partnerships across Europe and Asia, vetting medical equipment for ISO standards, NDA compliance, and tropical climate durability.',
    bullets: ['ISO 13485 certified factories', 'NDA regulatory clearance', 'Pre-shipment batch testing'],
    tag: 'Sourcing',
    image: serviceProcurementImg,
    alt: 'Direct procurement and international sourcing of verified medical equipment',
  },
  {
    step: '02',
    phase: 'Clinical Consultation',
    title: 'Specification Matching',
    desc: 'Collaborative facility assessments to align equipment specifications, power profiles, and throughput capacity with your clinical workload.',
    bullets: ['Caseload volume analysis', 'Power & spatial matching', 'Transparent itemized quotes'],
    tag: 'Consultation',
    image: serviceSalesImg,
    alt: 'Clinical consultation and equipment specification matching for healthcare providers',
  },
  {
    step: '03',
    phase: 'National Logistics',
    title: 'Safe Nationwide Delivery',
    desc: 'Dedicated cold-chain and shock-protected transit from our Bombo Road warehouse directly to healthcare facilities across all regions of Uganda.',
    bullets: ['Temperature-controlled transit', 'Secure palletized handling', 'On-site facility handover'],
    tag: 'Logistics',
    image: serviceDeliveryImg,
    alt: 'Nationwide medical logistics and secure hospital delivery across Uganda',
  },
  {
    step: '04',
    phase: 'Technical Support',
    title: 'Service & Maintenance',
    desc: 'Factory-certified biomedical engineering support providing commissioning, calibration, emergency repair, and preventative service contracts.',
    bullets: ['Certified biomedical team', 'On-site emergency repair', 'Genuine spare parts inventory'],
    tag: 'Aftercare',
    image: serviceRepairTechImg,
    alt: 'Biomedical engineering service and preventative medical equipment repair',
  },
];

export default function About() {
  return (
    <div>
      {/* Section 1: Hero Section — Architectural Showcase matching Home & Product Detail */}
      <section
        className="bg-white border-b border-slate-200 py-10 sm:py-16 lg:py-24"
        aria-labelledby="about-hero-heading"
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
                  FAB MEDICAL SUPPLIES &bull; UGANDA
                </span>
              </div>

              <h1
                id="about-hero-heading"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.22] sm:leading-[1.2]"
              >
                Equipping healthcare with <br className="hidden sm:inline" />
                <span className="text-[#21409A]">clinical certainty.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-[1.75] sm:leading-[1.85] max-w-xl">
                We support hospitals, diagnostic laboratories, and medical practices across Uganda with vetted clinical technology—bridging global standards with frontline healthcare delivery.
              </p>

              {/* Flat Rectangular Action Buttons in a Clean Horizontal Row */}
              <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
                <a
                  href="#who-we-are-heading"
                  className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors inline-flex items-center justify-center space-x-1.5 sm:space-x-2 text-center truncate"
                >
                  <span>Read Our Story</span>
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
              <div className="w-full aspect-[16/10] bg-white border border-slate-200 overflow-hidden rounded-xs shadow-xs">
                <img
                  src={companyOperatingRoomImg}
                  alt="Clinical healthcare environment in Uganda"
                  width="720"
                  height="450"
                  fetchpriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: WHO WE ARE (2-COLUMN SIDE-BY-SIDE SPLIT)
          ======================================================== */}
      <section
        className="bg-[#F8FAFC] border-b border-slate-200 py-14 sm:py-20 lg:py-28"
        aria-labelledby="who-we-are-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/90">
            {/* Left Side (6 cols): Who We Are Narrative (No buttons) */}
            <div
              className="lg:col-span-6 pb-8 lg:pb-0 lg:pr-14 xl:pr-20 flex flex-col justify-center space-y-5 sm:space-y-6"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-[2.5px] bg-[#21409A]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#21409A]">
                    Who We Are &bull; Kampala, Uganda
                  </span>
                </div>

                <h2
                  id="who-we-are-heading"
                  className="text-2xl sm:text-3xl lg:text-[44px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.25] sm:leading-[1.22]"
                >
                  Reliable Medical Supply. <br className="hidden sm:inline" />
                  Dedicated <span className="text-[#21409A]">Clinical Support.</span>
                </h2>

                <p className="text-base sm:text-lg text-slate-700 leading-[1.75] sm:leading-[1.85] pt-1">
                  FAB Medical Supplies Ltd. provides diagnostic and therapeutic equipment to hospitals, surgical centers, and laboratories across Uganda. From our central headquarters on Bombo Road, Kampala, we manage the complete equipment lifecycle from international sourcing and delivery to ongoing biomedical maintenance.
                </p>
              </div>
            </div>

            {/* Right Side (6 cols): Open Numbered Hairline Ledger */}
            <div
              className="lg:col-span-6 pt-8 lg:pt-0 lg:pl-14 xl:pl-20 space-y-6 sm:space-y-8"
              data-aos="fade-left"
              data-aos-duration="800"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#ED1C24]">
                    Core Capabilities
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0F172A] leading-snug">
                  How We Support Facilities
                </h3>
              </div>

              <div className="border-t border-slate-300 divide-y divide-slate-200">
                {WHO_WE_ARE_PILLARS.map((item, idx) => (
                  <div
                    key={item.num}
                    className="py-4 sm:py-6 flex items-start space-x-4 sm:space-x-5"
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay={idx * 100}
                  >
                    <span className="text-xs font-mono font-black text-[#ED1C24] pt-1 shrink-0">
                      {item.num}
                    </span>
                    <div className="space-y-1 sm:space-y-2">
                      <h4 className="text-base sm:text-[17px] font-bold text-[#0F172A] leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-sm sm:text-base text-slate-600 leading-[1.65] sm:leading-[1.8]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: CORPORATE PROFILE — HORIZONTAL CAPABILITY ROWS
          ======================================================== */}
      <section
        className="bg-white border-b border-slate-200 py-14 sm:py-20 lg:py-28"
        aria-labelledby="the-company-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Header */}
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 lg:pb-14"
            data-aos="fade-up"
            data-aos-duration="750"
          >
            <div className="space-y-3 sm:space-y-4 max-w-2xl">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#21409A]">
                  The Company &bull; Corporate Profile
                </span>
              </div>
              <h2
                id="the-company-heading"
                className="text-2xl sm:text-3xl lg:text-[44px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.25] sm:leading-[1.22]"
              >
                Built to Strengthen Clinical Care <span className="text-[#21409A]">Across Uganda.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed">
              From diagnostic sample benches to surgical control suites and recovery wards, we work alongside healthcare facilities to supply durable equipment matched to daily patient workload.
            </p>
          </div>

          {/* Horizontal Rows (Matches Home Section 4 Structure) */}
          <div className="border-t border-slate-300 divide-y divide-slate-200">
            {CORPORATE_PILLARS.map((item, idx) => (
              <div
                key={item.num}
                className="py-6 sm:py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-12 items-center"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay={idx * 80}
              >
                {/* Photo: Top on mobile (order-1 lg:order-3) */}
                <div className="order-1 lg:order-3 lg:col-span-3">
                  <div className="block w-full aspect-[16/10] bg-white border border-slate-200 overflow-hidden group rounded-xs shadow-xs">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Zone 1: Title & Summary */}
                <div className="order-2 lg:order-1 lg:col-span-4 space-y-2">
                  <span className="text-xs font-mono font-black text-[#ED1C24] block">
                    {item.num}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111827] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.65] sm:leading-[1.8]">
                    {item.summary}
                  </p>
                </div>

                {/* Zone 2: Bullets */}
                <div className="order-3 lg:order-2 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10 space-y-2 sm:space-y-3">
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#1F2937] leading-relaxed">
                    {item.bullets.map((b, i) => (
                      <li key={i} className="pl-1">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: WHAT FAB DOES — 2x2 BALANCED FEATURE WORKFLOW
          ======================================================== */}
      <section
        className="bg-[#F8FAFC] border-b border-slate-200 py-16 sm:py-24 lg:py-32"
        aria-labelledby="what-fab-does-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Top Header Row with Horizontal Action Buttons */}
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 lg:pb-16"
            data-aos="fade-up"
            data-aos-duration="750"
          >
            <div className="space-y-3 sm:space-y-4 max-w-2xl">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#21409A]">
                  What FAB Does &bull; Accountable Workflow
                </span>
              </div>
              <h2
                id="what-fab-does-heading"
                className="text-2xl sm:text-3xl lg:text-[44px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.25] sm:leading-[1.22]"
              >
                Four Core Functions. <span className="text-[#21409A]">One Accountable Workflow.</span>
              </h2>
            </div>

            {/* Action Buttons in a Clean Horizontal Row on all screen sizes */}
            <div className="grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto shrink-0">
              <Link
                to="/services"
                className="px-4 sm:px-7 py-3 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                Explore Full Services &rarr;
              </Link>
              <Link
                to="/contact"
                className="px-4 sm:px-7 py-3 sm:py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                Request Quotation
              </Link>
            </div>
          </div>

          {/* Option C: 2x2 Balanced Feature Grid with Generous Spacing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
            {WORKFLOW_STEPS.map((item, idx) => (
              <article
                key={item.step}
                className="group bg-white border border-slate-200 hover:border-[#21409A] transition-all duration-200 rounded-xs overflow-hidden shadow-xs hover:shadow-md grid grid-cols-1 sm:grid-cols-12 items-stretch"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay={(idx % 2) * 100}
              >
                {/* Left/Top: 16:10 Photo Stage */}
                <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto min-h-[190px] sm:min-h-full bg-slate-50/50 border-b sm:border-b-0 sm:border-r border-slate-100 flex items-center justify-center p-5 sm:p-6 relative select-none">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-slate-200 px-2.5 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-[#21409A] rounded-xs shadow-2xs">
                    {item.tag}
                  </div>
                </div>

                {/* Right: Content */}
                <div className="sm:col-span-7 p-6 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-black text-[#ED1C24]">
                        {item.step}
                      </span>
                      <span className="text-slate-300 font-mono">&bull;</span>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        {item.phase}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#0F172A] text-lg sm:text-xl leading-snug group-hover:text-[#21409A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <ul className="list-disc pl-4 space-y-1.5 text-xs text-[#1F2937] leading-relaxed pt-2 border-t border-slate-100">
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
