import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/Container';

// Section 1 & 2 photographic assets - authentic client equipment photography
import heroRadiologyImg from '../assets/products/theatre_lights_ceiling_led.webp';
import zoneTheatreImg from '../assets/products/operating_table_hydraulic.webp';
import zoneRadiologyImg from '../assets/products/vital_signs_monitor_touch.webp';
import zoneWardImg from '../assets/products/hospital_bed_ordinary_no_wheels.webp';
import categoryLabImg from '../assets/products/microscope_olympus_cx23.webp';
import categoryOpdImg from '../assets/products/diagnostic_otoscope_clinical.webp';

// Section 3 photographic assets (matching Home page Who We Serve)
import mulagoHospitalImg from '../assets/mulago hospital.jpg';
import labsImg from '../assets/medical laboratory.jpg';
import healthCentresImg from '../assets/who-we-serve-medcare.jpg';
import ngosImg from '../assets/ngos.jpg';
import patientsImg from '../assets/who-we-serve-patient.jpg';

/**
 * Who We Serve Page — FAB Medical Supplies Ltd.
 *
 * 1. Hero: Architectural broadsheet split with full-height clinical photography and bottom sector strip.
 * 2. Clinical Scope: Four core clinical zones (open hairline layout, concise hardware specs).
 * 3. The Institutions We Supply: Open hairline index of the four client groups.
 * 4. From Source to Facility: Typographic 4-stage delivery path.
 */
export default function WhoWeServe() {
  // Four Core Clinical Zones (R3)
  const clinicalZones = [
    {
      num: '01',
      zoneBadge: 'ZONE 01 • SURGICAL & ACUTE',
      title: 'Surgical & Acute Care',
      coverage: 'Operating Theatres, ICU & Resuscitation',
      hardwareList: [
        'Hydraulic Operating Tables',
        'Shadowless Surgical LED Lamps',
        'Multi-Parameter Patient Monitors',
        'High-Frequency Electrosurgical Diathermy',
      ],
      hardwareSummary: 'Operating Tables, Shadowless Lamps, Patient Monitors, Diathermy',
      image: zoneTheatreImg,
      alt: 'Operating theatre equipped with shadowless lamps and surgical systems',
      category: 'theatre-room',
    },
    {
      num: '02',
      zoneBadge: 'ZONE 02 • DIAGNOSTICS & PATHOLOGY',
      title: 'Diagnostics & Pathology',
      coverage: 'Radiology Suites, Ultrasound & Labs',
      hardwareList: [
        'Color Doppler Diagnostic Ultrasound',
        'Binocular & Optical Microscopes',
        'High-Speed Clinical Centrifuges',
        'Digital Vertical Autoclaves & Sterilizers',
      ],
      hardwareSummary: 'Color Doppler Ultrasound, Optical Microscopes, Centrifuges, Autoclaves',
      image: categoryLabImg,
      alt: 'Diagnostic clinical laboratory and medical imaging equipment',
      category: 'radiology-imaging',
    },
    {
      num: '03',
      zoneBadge: 'ZONE 03 • INPATIENT & MATERNITY',
      title: 'Inpatient & Maternity',
      coverage: 'Recovery Wards, Delivery Suites & Nursery',
      hardwareList: [
        'Multi-Function Hydraulic Delivery Beds',
        'Adjustable Hospital Inpatient Beds',
        'Infant Radiant Warmers & Phototherapy',
        'Bedside Cabinets & Mobile Overbed Tables',
      ],
      hardwareSummary: 'Hydraulic Delivery Beds, Hospital Beds, Infant Warmers, Ward Cabinets',
      image: zoneWardImg,
      alt: 'Hospital inpatient ward beds and patient recovery infrastructure',
      category: 'hospital-furniture',
    },
    {
      num: '04',
      zoneBadge: 'ZONE 04 • PRIMARY CARE & OPD',
      title: 'Primary Care & Utilities',
      coverage: 'OPD Clinics, Sterilization & Waste',
      hardwareList: [
        'Standard Clinical Examination Couches',
        'Wall-Mounted Diagnostic ENT Sets',
        'Oxygen Concentrators & Cylinders',
        'Medical Sharps & Clinical Waste Systems',
      ],
      hardwareSummary: 'Examination Couches, Diagnostic Sets, Oxygen Equipment, Sterilization',
      image: categoryOpdImg,
      alt: 'Outpatient consultation room and examination equipment',
      category: 'opd-consultation',
    },
  ];

  // Five comprehensive institution sectors FAB supplies (matching Home Page Who We Serve with expanded clinical scope)
  const clientSectors = [
    {
      num: '01',
      tier: 'TERTIARY & SPECIALIZED CARE',
      title: 'Hospitals & Referral Centres',
      desc: 'Turnkey departmental outfitting, regulatory importation, and biomedical support for national, regional, and private referral hospitals across Uganda. We support complex healthcare institutions with verified manufacturer sourcing, cold-chain delivery, and ongoing technical service-level agreements.',
      bullets: [
        'Operating Theatre Suites, Surgical Tables & Electrosurgical Diathermy',
        'Intensive Care (ICU) Multi-Parameter Monitors, Ventilators & Infusion Pumps',
        'Diagnostic Radiology, Color Doppler Ultrasound & Fixed X-Ray Systems',
        'Multi-Crank Inpatient Hospital Beds, Bedside Lockers & Autoclave Sterilizers',
      ],
      image: mulagoHospitalImg,
      alt: 'Mulago National Referral Hospital in Uganda',
      link: '/products',
      cta: 'Explore Hospital Equipment',
    },
    {
      num: '02',
      tier: 'PATHOLOGY & RESEARCH',
      title: 'Diagnostic Laboratories & Institutes',
      desc: 'High-precision analytical instrumentation, optical microscopy, and biosafety systems supplied to hospital laboratories, independent diagnostic centers, and medical research institutes. Vetted for clinical repeatability, compliant with NDA guidelines, and backed by genuine manufacturer calibration standards.',
      bullets: [
        'Automated Hematology, Clinical Chemistry & Electrolyte Analyzers',
        'Binocular Optical & Research Microscopes with High-Resolution Optics',
        'High-Speed Clinical Centrifuges with Electronic Safety Interlocks',
        'Class II Type A2 Biosafety Cabinets & Digital Laboratory Autoclaves',
      ],
      image: labsImg,
      alt: 'Clinical diagnostic laboratory equipped by FAB Medical Supplies',
      link: '/products/laboratory',
      cta: 'Explore Laboratory Instrumentation',
    },
    {
      num: '03',
      tier: 'PRIMARY CARE & MATERNITY',
      title: 'Health Centres & Specialized Clinics',
      desc: 'Reliable outpatient examination furniture and maternal-neonatal health hardware engineered for community clinics, Health Centre IV facilities, and private practices. Built for high patient turnover and frontline clinical durability across urban and upcountry healthcare settings.',
      bullets: [
        'Heavy-Duty Clinical Examination Couches & Diagnostic Stools',
        'Multi-Function Hydraulic Obstetric Delivery Beds & Fetal Doppler Monitors',
        'Digital & Aneroid Blood Pressure Monitors, Otoscopes & Diagnostic Sets',
        'Infant Radiant Warmers, Phototherapy Units & Resuscitation Apparatus',
      ],
      image: healthCentresImg,
      alt: 'Community health centre and clinic facility in Uganda',
      link: '/products/opd-consultation',
      cta: 'Explore Clinic & Outpatient Equipment',
    },
    {
      num: '04',
      tier: 'HUMANITARIAN & PUBLIC HEALTH',
      title: 'NGOs & Global Health Programs',
      desc: 'Customized procurement packages, portable field diagnostics, and rapid emergency intervention kits for international NGOs, faith-based medical bureaus, and donor-funded health initiatives. We manage direct customs clearance, central warehousing at Bombo Road, and secure dispatch to remote and refugee-settlement facilities.',
      bullets: [
        'Rugged Portable Ultrasound & Battery-Backed Field Diagnostic Systems',
        'Emergency Trauma Resuscitation Kits, Mobile Oxygen Delivery & Suction Units',
        'Point-of-Care Diagnostic Screening Kits & Protective Clinical Consumables',
        'Cold-Chain Vaccine Carriers & Temperature-Controlled Transport Coolers',
      ],
      image: ngosImg,
      alt: 'NGO public health outreach program in Uganda',
      link: '/products',
      cta: 'Explore Partner & NGO Solutions',
    },
    {
      num: '05',
      tier: 'HOME CARE & REHABILITATION',
      title: 'Individual Patients & Home Care',
      desc: 'Safe, clinical-grade mobility and home monitoring solutions for individuals recovering from surgery, managing chronic conditions, or requiring assisted long-term home nursing. We supply families and caregivers with sanitized, hospital-grade technology that is straightforward to operate with full warranty support.',
      bullets: [
        'Manual Foldable & Motorized Electric Mobility Wheelchairs',
        'Multi-Crank Home-Care Beds with Protective Side Rails & Orthopedic Mattresses',
        'Continuous Home Oxygen Concentrators (5L & 10L) with Nebulizer Functions',
        'Automatic Digital Blood Pressure Monitors, Pulse Oximeters & Patient Alarms',
      ],
      image: patientsImg,
      alt: 'Individual patient home care and mobility support in Uganda',
      link: '/products/hospital-furniture',
      cta: 'Explore Home Care & Mobility',
    },
  ];

  // 4 connected stages for Section 4 (From Source to Facility)
  const supplyChainStages = [
    {
      step: '01',
      phase: 'GLOBAL SOURCING',
      title: 'Sourced & Verified',
      desc: 'Direct importation of hospital apparatus, surgical instruments, and laboratory reagents from certified international manufacturers conforming to ISO, CE, and NDA standards.',
      milestone: 'Verified Factory Origin & NDA Compliance',
      operationalNote: 'Origin: Direct Factory OEM Sourcing',
    },
    {
      step: '02',
      phase: 'LOGISTICS & INSPECTION',
      title: 'Secure National Dispatch',
      desc: 'Centralized warehousing at Emka House, Bombo Road Kampala. Physical verification, batch testing, and secure cold-chain dispatch across Uganda.',
      milestone: 'Central Depot Pre-Dispatch QA',
      operationalNote: 'Hub: Central Depot, Bombo Rd Kampala',
    },
    {
      step: '03',
      phase: 'ON-SITE DELIVERY',
      title: 'Facility Handover',
      desc: 'Direct on-site handover to biomedical engineers, hospital superintendents, or clinic administrators with verified manifests and commissioning checks.',
      milestone: 'Biomedical Protocol Commissioning',
      operationalNote: 'Handover: On-Site Delivery Nationwide',
    },
    {
      step: '04',
      phase: 'LIFECYCLE SERVICE',
      title: 'Ongoing Biomedical Support',
      desc: 'Scheduled preventative calibration, responsive diagnostic repair, genuine spare parts replacement, and warranty coverage by FAB local technicians.',
      milestone: 'Continuous Biomedical SLA Coverage',
      operationalNote: 'Support: Dedicated Kampala Engineering Team',
    },
  ];

  return (
    <div className="bg-white min-h-screen text-[#0F172A] selection:bg-[#21409A] selection:text-white">
      {/* ========================================================
          1. HERO: ARCHITECTURAL SHOWCASE (MATCHING ABOUT & SERVICES)
          ======================================================== */}
      <section
        className="bg-white border-b border-slate-200 py-10 sm:py-16 lg:py-24"
        aria-labelledby="wws-hero-heading"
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
                  WHO WE SERVE &bull; HEALTHCARE CLIENTELE
                </span>
              </div>

              <h1
                id="wws-hero-heading"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.22] sm:leading-[1.2]"
              >
                Equipping the facilities that <br className="hidden sm:inline" />
                <span className="text-[#21409A]">care for Uganda.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-[1.75] sm:leading-[1.85] max-w-xl">
                Hospitals, clinics, diagnostic laboratories, and health partners across Uganda depend on FAB for reliable equipment procurement, importation, and biomedical servicing.
              </p>

              {/* Flat Rectangular Action Buttons in a Clean Horizontal Row */}
              <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
                <a
                  href="#clinical-zones-heading"
                  className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors inline-flex items-center justify-center space-x-1.5 sm:space-x-2 text-center truncate"
                >
                  <span>Clinical Scope</span>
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
                  src={heroRadiologyImg}
                  alt="Hospital radiology and clinical diagnostic facility equipped by FAB Medical Supplies in Uganda"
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
          2. CLINICAL SCOPE: FOUR CORE CLINICAL ZONES
          ======================================================== */}
      <section
        className="py-14 sm:py-20 lg:py-28 bg-white border-b border-slate-200"
        aria-labelledby="clinical-zones-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Section Header */}
          <div
            className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6"
            data-aos="fade-up"
            data-aos-duration="750"
          >
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#21409A]">
                  FACILITY COVERAGE &bull; CLINICAL DEPARTMENTS
                </span>
              </div>
              <h2
                id="clinical-zones-heading"
                className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold text-[#111827] tracking-tight leading-[1.2]"
              >
                Four Core <span className="text-[#21409A]">Clinical Zones.</span>
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                From emergency surgical intervention to routine diagnostics, FAB delivers complete departmental outfitting tailored to hospital tiers and clinical caseloads.
              </p>
            </div>
            <div>
              <Link
                to="/products"
                className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-[#21409A] hover:text-[#ED1C24] transition-colors border-b border-[#21409A]/30 pb-1"
              >
                <span>Browse Full Product Directory</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* 2x2 Architectural Feature Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {clinicalZones.map((zone, idx) => (
              <article
                key={zone.num}
                className="border border-slate-200 bg-white hover:border-[#21409A] transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between overflow-hidden group"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay={(idx % 2) * 100}
              >
                {/* Clean Photo Stage with 16:9 Aspect (No Overlapping Badges) */}
                <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-200">
                  <img
                    src={zone.image}
                    alt={zone.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width="720"
                    height="405"
                    loading="lazy"
                  />
                </div>

                {/* Content Stage */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
                        {zone.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-mono text-[#21409A] mt-1.5 font-semibold">
                        {zone.coverage}
                      </p>
                    </div>

                    {/* Primary Hardware Structured Checklist */}
                    <div className="pt-3 border-t border-slate-100 space-y-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        VERIFIED PRIMARY HARDWARE
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {zone.hardwareList.map((item, idx) => (
                          <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ED1C24] mt-1.5 shrink-0" aria-hidden="true" />
                            <span className="leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* High-Visibility Solid Blue Action Button */}
                  <div className="pt-2">
                    <Link
                      to={`/products/${zone.category}`}
                      className="w-full bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide py-3 px-5 transition-colors flex items-center justify-between text-center"
                    >
                      <span>Explore {zone.title} Outfitting</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>


      {/* ========================================================
          3. THE INSTITUTIONS WE SUPPLY (EXPANDED ARCHITECTURAL ECOSYSTEM)
          ======================================================== */}
      <section
        className="py-16 sm:py-24 lg:py-32 bg-[#F8FAFC] border-b border-slate-200"
        aria-labelledby="institutions-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Header with Horizontal Action Buttons */}
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14 lg:pb-16 border-b border-slate-300"
            data-aos="fade-up"
            data-aos-duration="750"
          >
            <div className="space-y-3 sm:space-y-4 max-w-2xl">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#21409A]">
                  CLIENT PROFILES &bull; INSTITUTIONAL DIRECTORY
                </span>
              </div>
              <h2
                id="institutions-heading"
                className="text-2xl sm:text-3xl lg:text-[44px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.25] sm:leading-[1.22]"
              >
                The Institutions <span className="text-[#21409A]">We Supply.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                From national referral hospitals and independent pathology laboratories to community clinics, international NGOs, and home-care patients across Uganda.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto shrink-0">
              <Link
                to="/products"
                className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                <span>Explore Products &rarr;</span>
              </Link>
              <Link
                to="/contact"
                className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                Request Quotation
              </Link>
            </div>
          </div>

          {/* Generously Spaced Horizontal Sector Rows */}
          <div className="divide-y divide-slate-200">
            {clientSectors.map((sector, idx) => (
              <article
                key={sector.num}
                className="py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay={idx * 80}
              >
                {/* Photo Stage (Displayed first on mobile, rightmost on desktop) */}
                <div className="order-1 lg:order-3 lg:col-span-3">
                  <div className="w-full aspect-[16/10] bg-white border border-slate-200 overflow-hidden rounded-xs shadow-xs group">
                    <img
                      src={sector.image}
                      alt={sector.alt}
                      width="600"
                      height="375"
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Left Stage (Col 4): Sector Index, Title, Expanded Narrative & Focus Tags */}
                <div className="order-2 lg:order-1 lg:col-span-4 space-y-3.5">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl sm:text-3xl font-mono font-bold text-[#ED1C24]">
                      {sector.num}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                      {sector.tier}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl lg:text-[25px] font-bold text-[#111827] leading-snug">
                    {sector.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-[1.8] sm:leading-[1.85]">
                    {sector.desc}
                  </p>
                </div>

                {/* Center Stage (Col 5): Primary Hardware Checklist & Action Button */}
                <div className="order-3 lg:order-2 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10 xl:pl-12 space-y-4 sm:space-y-5">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3">
                      SUPPLIED CLINICAL HARDWARE &amp; CAPABILITIES
                    </span>
                    <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#1F2937] leading-[1.7]">
                      {sector.bullets.map((b, i) => (
                        <li key={i} className="flex items-start space-x-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ED1C24] mt-2 shrink-0" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <Link
                      to={sector.link}
                      className="inline-flex items-center space-x-2 px-4 py-2.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors rounded-xs shadow-xs"
                    >
                      <span>{sector.cta}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>

              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          4. FROM SOURCE TO FACILITY (SUPPLY CHAIN INTEGRITY)
          ======================================================== */}
      <section
        className="py-16 sm:py-24 lg:py-32 bg-white border-b border-slate-200"
        aria-labelledby="supply-chain-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Section Header with Horizontal Action Buttons */}
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14 border-b border-slate-300 mb-10 sm:mb-14"
            data-aos="fade-up"
            data-aos-duration="750"
          >
            <div className="space-y-3 sm:space-y-4 max-w-2xl">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#21409A]">
                  SUPPLY CHAIN INTEGRITY &bull; QUALITY ASSURANCE
                </span>
              </div>
              <h2
                id="supply-chain-heading"
                className="text-2xl sm:text-3xl lg:text-[44px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.25] sm:leading-[1.22]"
              >
                From Source <span className="text-[#21409A]">to Facility.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Four verified stages of clinical procurement, quality inspection, and technical delivery ensuring every installation arrives calibrated and intact across Uganda.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto shrink-0">
              <Link
                to="/services"
                className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                Our Full Services &rarr;
              </Link>
              <Link
                to="/contact"
                className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                Request Quotation
              </Link>
            </div>
          </div>

          {/* Connected Architectural Process Pipeline */}
          <div className="relative">
            {/* Desktop Connecting Rail */}
            <div
              className="hidden lg:block absolute top-6 left-12 right-12 h-[2px] bg-slate-200 z-0"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
              {supplyChainStages.map((stage, idx) => (
                <article
                  key={stage.step}
                  className="border border-slate-200 bg-white p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-[#21409A] transition-all duration-300 shadow-xs hover:shadow-md rounded-xs group"
                  data-aos="fade-up"
                  data-aos-duration="700"
                  data-aos-delay={idx * 100}
                >
                  <div className="space-y-4">
                    {/* Step Node & Phase Indicator */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 bg-white border-2 border-[#21409A] text-[#21409A] font-mono font-bold text-base flex items-center justify-center rounded-xs shadow-xs group-hover:bg-[#21409A] group-hover:text-white transition-colors">
                        {stage.step}
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#ED1C24] uppercase tracking-wider">
                        {stage.phase}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#111827] tracking-tight">
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-[1.75] mt-2">
                        {stage.desc}
                      </p>
                    </div>
                  </div>

                  {/* Milestone Guarantee */}
                  <div className="pt-3 border-t border-slate-100 flex items-center space-x-2 text-[11px] font-mono text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                    <span className="truncate">{stage.milestone}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
