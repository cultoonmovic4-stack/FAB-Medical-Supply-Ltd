import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '../components/Container';
import ProductDetail from '../components/ProductDetail';
import { products } from '../data/products';

// Authentic company equipment photography samples
import realHospitalBedImg from '../assets/products/1 crank hospital bed ABS.jpg';
import realAutoclaveImg from '../assets/products/autoclave.jpg';

const REAL_SAMPLE_UNITS = [
  {
    id: 'real-hospital-bed-abs',
    name: '1 Crank Hospital Bed (ABS)',
    categoryId: 'hospital-furniture',
    categoryName: 'General Hospital Furniture',
    summary:
      'Manual single-crank clinical ward bed constructed with an epoxy powder-coated steel frame, detachable ABS head and foot boards, and independent locking castor wheels.',
    image: realHospitalBedImg,
    customDetails: {
      overview:
        'The 1 Crank Hospital Bed (ABS) is a durable manual inpatient bed designed for everyday hospital ward care and patient recovery. It combines smooth mechanical backrest adjustment with disinfectant-resistant ABS boards and locking castors for dependable bedside nursing.',
      highlights: [
        {
          title: 'Smooth Backrest Elevation',
          description:
            'Rear manual lead-screw crank adjusts the backrest smoothly between 0° and 75° to support patient sitting, feeding, and respiratory comfort.',
        },
        {
          title: 'Detachable ABS Head & Foot Boards',
          description:
            'High-impact molded ABS panels resist hospital disinfectants and lift off quickly for emergency resuscitation or patient transfer.',
        },
        {
          title: 'Reinforced Steel Mattress Platform',
          description:
            'Perforated cold-rolled steel deck with epoxy powder coating promotes mattress ventilation and withstands heavy daily ward use.',
        },
        {
          title: 'Fold-Away Crank Handle',
          description:
            'Telescopic crank handle folds neatly flush beneath the foot frame when not in use to prevent staff leg impacts around the bedside.',
        },
        {
          title: 'Independent Locking Castors',
          description:
            'Four silent swivel castor wheels with individual foot-operated brakes hold the bed frame firmly stationary during patient movement.',
        },
        {
          title: 'Integrated IV Pole Sockets',
          description:
            'Corner frame sockets accommodate standard telescopic intravenous drip stands and bedside drainage bag hooks.',
        },
        {
          title: 'Versatile Ward Application',
          description:
            'Ideal for general inpatient wards, maternity recovery suites, outpatient observation rooms, and regional health centres.',
        },
      ],
      howItWorks:
        'A fold-away manual crank located at the foot end of the bed drives an enclosed steel worm-screw mechanism beneath the mattress platform. Turning the handle smoothly raises or lowers the hinged upper backrest section between flat supine and upright sitting positions without requiring electrical power. Over-travel protection built into the screw mechanism prevents gear jamming at maximum elevation, while individual foot brakes lock all four wheels securely during nursing procedures.',
      howSteps: [
        {
          num: '01',
          title: 'Lead-Screw Crank Engagement',
          desc: 'Unfolding and rotating the rear handle turns a sealed steel worm-screw beneath the bed deck.',
        },
        {
          num: '02',
          title: 'Smooth Backrest Articulation',
          desc: 'The hinged upper mattress section elevates smoothly from 0° flat supine up to 75° upright Fowler sitting.',
        },
        {
          num: '03',
          title: 'Four-Point Castor Braking',
          desc: 'Foot-actuated locks on each wheel secure both swivel and roll motion during patient transfer.',
        },
      ],
      whatItIsUsedFor: [
        'General Inpatient Wards: Daily patient hospitalization, medical treatment, and post-surgical recovery.',
        'Respiratory & Feeding Support: Elevating the upper torso for comfortable oral feeding, medication intake, and easier breathing.',
        'Maternity & Observation Units: Reliable patient resting platform for antenatal observation, postnatal recovery, and short-stay clinics.',
        'Non-Electric Clinical Environments: Dependable mechanical patient positioning in wards where zero reliance on mains electricity is preferred.',
      ],
    },
  },
  {
    id: 'real-autoclave-steam',
    name: 'Portable Pressure Steam Autoclave',
    categoryId: 'laboratory',
    categoryName: 'Laboratory & Sterilization Equipment',
    summary:
      'Heavy-gauge stainless steel vertical pressure steam sterilizer with dual-scale top pressure gauge, radial wing-nut safety clamps, and dual pressure relief valves.',
    image: realAutoclaveImg,
    customDetails: {
      overview:
        'The Portable Pressure Steam Autoclave is a heavy-gauge seamless stainless steel sterilizer built for rapid, reliable steam sterilization of surgical instruments, dressings, glassware, and laboratory media.',
      highlights: [
        {
          title: 'Heavy-Gauge Stainless Steel Chamber',
          description:
            'Seamless corrosion-resistant 304 stainless steel outer drum and removable perforated inner basket withstand repeated high-pressure cycles.',
        },
        {
          title: 'Dual-Scale Pressure & Temperature Gauge',
          description:
            'Top-mounted analog dial displays both internal pressure (MPa/psi) and corresponding saturated steam temperature (°C) clearly.',
        },
        {
          title: 'Radial Wing-Nut Safety Clamps',
          description:
            'Perimeter steel wing bolts tighten evenly around the lid flange against a silicone gasket to ensure an airtight seal.',
        },
        {
          title: 'Dual Over-Pressure Relief System',
          description:
            'Equipped with an automated spring-loaded safety relief valve and manual air-exhaust valve to prevent excessive chamber pressure.',
        },
        {
          title: 'Rapid Saturated Steam Generation',
          description:
            'Immersion electric heating element at the chamber base brings water rapidly to 121°C–126°C sterilization temperature.',
        },
        {
          title: 'Insulated Lid Handle',
          description:
            'Heat-resistant molded top handle allows safe lid removal and basket unloading once chamber pressure returns to zero.',
        },
        {
          title: 'Versatile Clinical & Lab Application',
          description:
            'Ideal for minor operating theatres, outpatient clinics, dental practices, maternity units, and microbiology laboratories.',
        },
      ],
      howItWorks:
        'Clean water poured into the bottom reservoir of the autoclave is heated by the lower immersion element to generate steam. As steam rises around the perforated inner instrument basket, cooler ambient air is purged through the top exhaust valve before the valve is closed. Once sealed, saturated steam pressure builds inside the vessel, raising the steam temperature to 121°C–126°C. Pressurized moist heat penetrates instrument surfaces and wrapped packs to denature microbial proteins and eliminate bacteria, viruses, and heat-resistant spores.',
      howSteps: [
        {
          num: '01',
          title: 'Chamber Loading & Heating',
          desc: 'Water at the vessel base is heated while instruments rest above inside the perforated stainless basket.',
        },
        {
          num: '02',
          title: 'Air Purge & Pressurization',
          desc: 'Rising steam evacuates cooler air pockets before sealing to build saturated steam at 121°C–126°C.',
        },
        {
          num: '03',
          title: 'Moist-Heat Sterilization',
          desc: 'Pressurized steam penetrates wrapped packs and surfaces, eradicating bacteria, fungi, and spores.',
        },
      ],
      whatItIsUsedFor: [
        'Surgical Instrument Sterilization: Complete sterilization of stainless steel forceps, scissors, needle holders, and minor procedure trays.',
        'Laboratory Media & Glassware: Autoclaving culture media, flasks, test tubes, pipette tips, and microbiological labware.',
        'Dressings & Maternity Packs: Preparing sterile gauze dressings, cotton swabs, surgical drapes, and delivery kits.',
        'Outpatient & Dental Infection Control: Routine daily instrument turnaround in dental clinics, health centres, and dressing rooms.',
      ],
    },
  },
];

export default function ProductDetailTest() {
  const navigate = useNavigate();
  const [selectedUnitId, setSelectedUnitId] = useState('real-hospital-bed-abs');

  const realSample = REAL_SAMPLE_UNITS.find((u) => u.id === selectedUnitId);
  const catalogueProduct = products.find((p) => p.id === selectedUnitId) || products[1];
  const product = realSample || catalogueProduct;

  return (
    <div>
      {/* Compact Preview Unit Switcher */}
      <aside aria-label="Unit Preview Switcher" className="sticky top-0 z-50 bg-[#0F172A] text-white border-b border-slate-800">
        <Container>
          <div className="py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-slate-200">
              Finalized Product Details Layout (Direction 1)
            </span>

            <div className="flex items-center space-x-2">
              <span className="text-slate-400">Preview Product:</span>
              <select
                value={selectedUnitId}
                onChange={(e) => setSelectedUnitId(e.target.value)}
                className="bg-slate-800 text-white border border-slate-700 px-2.5 py-1 focus:outline-none cursor-pointer"
              >
                <option value="real-hospital-bed-abs">1 Crank Hospital Bed (Real Photo)</option>
                <option value="real-autoclave-steam">Steam Autoclave (Real Photo)</option>
                <option value="ct-scanner">CT Scanner</option>
                <option value="patient-monitor-icu">ICU Patient Monitor</option>
              </select>
            </div>
          </div>
        </Container>
      </aside>

      <ProductDetail
        product={product}
        onBack={() => navigate('/products')}
        onSelectProduct={(p) => setSelectedUnitId(p.id)}
      />
    </div>
  );
}
