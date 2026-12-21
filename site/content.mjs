export const services = [
  {
    id: 'fire-detection-alarm', icon: 'alarm', name: 'Fire Alarm Systems',
    intro: 'We design, install and maintain conventional and addressable fire alarms. If your system has stopped working, we can trace the fault and bring it back into service.',
    scope: [
      'Prepare system layouts and drawings for your building.',
      'Supply and install detectors, call points, sounders, strobes and control panels.',
      'Test and commission new installations.',
      'Inspect panels, test detectors and repair faults in existing systems.'
    ],
    brochure: 'alarm', brochureName: 'Fire Detection Systems',
    ask: 'For repairs, include the panel brand and any fault message on the display.'
  },
  {
    id: 'fire-hydrant-suppression', icon: 'hydrant', name: 'Fire Hydrant Systems',
    intro: 'We install and maintain hydrant networks, fire water systems and pump rooms for factories, warehouses and commercial buildings.',
    scope: [
      'Design yard and ring main networks, hose cabinets and landing valve layouts.',
      'Supply and install main, jockey and standby pumps and fire brigade inlet connections.',
      'Commission the system and check pump performance, valves and pipework.',
      'Find faults and restore non-working hydrant systems.'
    ],
    brochure: 'hydrant', brochureName: 'Fire Hydrant Systems',
    photo: 'hose-reel', caption: 'Hose reel inspection', alt: 'Two technicians handling a fire hose at a wall-mounted reel',
    ask: 'Tell us whether the work involves a new installation, a pump room or an existing network.'
  },
  {
    id: 'sprinkler-systems', icon: 'sprinkler', name: 'Sprinkler Systems',
    intro: 'Our team designs and installs automatic sprinklers and services existing systems, from the control valves to the sprinkler heads.',
    scope: [
      'Plan the sprinkler layout for your facility.',
      'Install sprinkler heads, pipework, valves and accessories.',
      'Test and commission new installations.',
      'Inspect existing systems, locate faults and carry out maintenance.'
    ],
    ask: 'Tell us what the building is used for, the floor area and whether sprinklers are already in place.'
  },
  {
    id: 'foam-suppression', icon: 'foam', name: 'Foam & FM-200 Suppression',
    intro: 'We supply and service foam systems for flammable liquid hazards and FM-200 clean agent systems for sensitive equipment.',
    scope: [
      'Assess the area to be protected and prepare the system design.',
      'Install and maintain foam tanks, proportioners, valves and discharge devices.',
      'Supply and commission FM-200 cylinders, detection panels, nozzles and release controls.',
      'Test system pressure and operation, inspect discharge paths and correct faults.'
    ],
    brochure: 'fm200', brochureName: 'FM-200 Fire Suppression',
    ask: 'Describe the area, materials or equipment you need to protect.'
  },
  {
    id: 'wastewater-recycling', icon: 'water', name: 'Effluent Treatment Plants',
    intro: 'We design, supply and operate effluent treatment plants (ETPs) for industrial and commercial sites. The design takes account of your production process and discharge requirements.',
    scope: [
      'Design primary, secondary and tertiary treatment stages.',
      'Install and commission chemical and biological treatment systems, tanks, clarifiers and filters.',
      'Monitor plant performance and water quality, and maintain operating records.',
      'Provide preventive maintenance, troubleshooting and repairs.'
    ],
    brochure: 'etp', brochureName: 'Effluent Treatment Plants',
    ask: 'Include the industry, approximate daily flow and any operating issues at the plant.'
  },
  {
    id: 'fire-investigation', icon: 'investigation', name: 'Fire Incident Investigation',
    intro: 'We investigate how a fire started, what contributed to it and what can reduce the risk of a similar event.',
    scope: [
      'Review the circumstances of the incident and the available evidence.',
      'Identify root causes and document the findings in a written report.',
      'Recommend corrective and preventive measures for your site.'
    ],
    ask: 'Include the site location, the date of the incident and the type of facility.'
  },
  {
    id: 'ehs-audits', icon: 'audit', name: 'EHS Audits',
    intro: 'Qualified auditors review environment, health and safety (EHS) practices across your operations and identify gaps that need attention.',
    scope: [
      'Agree on the areas, processes and requirements to include in the audit.',
      'Review site conditions, safety procedures and supporting records.',
      'Document findings and recommend practical steps for compliance and improvement.'
    ],
    photo: 'site-review', caption: 'On-site document review', alt: 'A site team reviewing records together at a desk',
    ask: 'Include the facility type, location and areas you would like the audit to cover.'
  },
  {
    id: 'rack-inspection', icon: 'rack', name: 'Warehouse Rack Inspection',
    intro: 'We inspect and test warehouse storage racks to help your team assess whether they are safe for continued use.',
    scope: [
      'Inspect existing racks for damage and visible deformation.',
      'Test rack deflection to measure movement under load.',
      'Carry out load testing on warehouse racks.'
    ],
    ask: 'Include the rack type, approximate number of bays and rated loads if known.'
  },
  {
    id: 'ehs-systems-training', icon: 'training', name: 'Fire Safety Training & Drills',
    intro: 'We combine fire prevention talks with practical sessions so staff can practise using firefighting equipment and evacuating the workplace.',
    scope: [
      'Deliver fire safety lectures for your workforce.',
      'Demonstrate the use of fire extinguishers and hydrant systems.',
      'Plan and run evacuation drills with your site team.'
    ],
    ask: 'Include the number of participants, shift times and whether you need a practical session, a drill or both.'
  }
]

const waterBrands = 'Tyco, Viking, Victaulic, Reliable, Mech, Angus Fire and Chemguard'

export const supplies = [
  {
    name: 'Fire Alarm Systems',
    items: [
      'Conventional and addressable control panels and repeater panels',
      'Smoke, heat, multi-sensor, beam and flame detectors',
      'Aspirating smoke detection and linear heat detection',
      'Manual call points, sounders, sounder flashers and strobes',
      'Input/output modules, zone interfaces and loop isolators',
      'Batteries, power supplies, fire-resistant and shielded cables, conduits and installation accessories'
    ],
    brands: 'Gent by Honeywell, Honeywell (Notifier, Morley-IAS and System Sensor), Simplex, Context Plus, Hochiki, Apollo, Inim, Tanda, Bosch and Siemens. Cable brands include LLT, Ventcroft and Indus Cables'
  },
  {
    name: 'Fire Hydrant Systems',
    items: [
      'Hydrant and landing valves, hydrant pillars and fire department connections',
      'MS and GI piping, fittings, flanges and supports',
      'Gate, butterfly and check valves, pressure gauges and flow switches',
      'Hoses, reels, cabinets, couplings, branch pipes and nozzles',
      'Electric, diesel and jockey pumps with controllers'
    ],
    brands: waterBrands
  },
  {
    name: 'Sprinkler Systems',
    items: ['Sprinkler heads and pipework', 'Alarm check and deluge valves', 'Flow and tamper switches, test and drain assemblies'],
    brands: waterBrands
  },
  {
    name: 'Foam Suppression Systems',
    items: ['AFFF and AR-AFFF foam concentrate', 'Bladder tanks, proportioners and foam pumps', 'Nozzles, foam chambers, monitors and control panels'],
    brands: waterBrands
  },
  {
    name: 'Fire Extinguishers & Safety Equipment',
    items: [
      'Dry chemical powder, CO₂, foam, water and clean agent extinguishers, including trolley units',
      'Extinguisher refills, valves, gauges, discharge hoses, pins and seals',
      'Fire blankets, spill kits, emergency lights, exit signs and safety signage'
    ],
    brands: 'Kidde and other Pakistani and international brands'
  },
  {
    name: 'Effluent Treatment Plants',
    items: ['Pumps, blowers, dosing systems and mixers', 'Instrumentation, sensors and PLC control panels']
  }
]

export const contact = {
  phones: ['021-35644589', '0316-9043273', '0333-3564589', '0323-3963928'],
  emails: ['info@rmcpk.org', 'afaq.ahmed@rmcpk.org'],
  whatsapp: 'https://wa.me/923169043273',
  facebook: 'https://www.facebook.com/share/1Dusxo37hj/',
  linkedin: 'https://www.linkedin.com/company/risk-management-consultants-rmc/',
  offices: {
    Karachi: 'Suite M-0, Mezzanine Floor, Fareed Chamber, Abdullah Haroon Road, Karachi',
    Islamabad: 'National Police Foundation, Sector O-9, Islamabad'
  }
}
