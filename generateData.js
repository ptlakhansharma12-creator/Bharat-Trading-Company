const fs = require('fs');
const path = require('path');

const data = `export interface DetailedProductInfo {
  coreFeatures: { title: string; description: string }[];
  technicalSpecifications: { label: string; value: string }[];
  applications: string[];
  videoDemonstration?: string;
  galleryImages?: string[];
}

export const PRODUCT_DETAILS: Record<string, DetailedProductInfo> = {
  'tubular-heaters': {
    coreFeatures: [
      { title: 'Unmatched Versatility', description: 'Can be bent and formed into complex shapes to fit specific applications.' },
      { title: 'Superior Heat Transfer', description: 'High-purity MgO compaction provides maximum thermal conductivity.' },
      { title: 'Durable Construction', description: 'Robust sheath materials ensure resistance to corrosion and high temperatures.' },
      { title: 'Custom Engineered', description: 'Tailored to your exact specifications, including wattage, voltage, and terminations.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Stainless Steel (304, 316, 321), Incoloy® (800, 840), Titanium, Copper' },
      { label: 'Standard Diameters', value: '6.5mm, 8.0mm, 11.0mm, 12.5mm, 16.0mm (custom sizes available)' },
      { label: 'Voltage', value: 'Up to 480V AC, single or three-phase' },
      { label: 'Maximum Temperature', value: 'Up to 750°C (1382°F) depending on sheath material' },
      { label: 'Wattage Tolerance', value: '+5%, -10%' },
      { label: 'Insulation', value: 'High-Purity Magnesium Oxide (MgO)' },
      { label: 'Resistance Wire', value: 'Nickel-Chromium (NiCr) 80/20' },
      { label: 'Terminations', value: 'Threaded Studs, Lead Wires, Terminal Pins' }
    ],
    applications: ['Plastics & Rubber', 'Food Processing', 'Chemical Tanks', 'HVAC Systems', 'Medical Equipment', 'Packaging Machinery', 'Scientific Instruments', 'Ovens & Dryers', 'Boilers & Water Heating', 'Oil & Gas'],
    videoDemonstration: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'hd-heater': {
    coreFeatures: [
      { title: 'High Watt Density', description: 'Engineered for applications requiring intense heat in compact spaces.' },
      { title: 'Precision Control', description: 'Provides accurate and uniform temperature distribution.' },
      { title: 'Long Lifespan', description: 'Constructed with premium materials to withstand high thermal stress.' },
      { title: 'Compact Design', description: 'Ideal for tight installations where space is limited.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Stainless Steel, Incoloy®' },
      { label: 'Watt Density', value: 'Up to 100 W/in² (15.5 W/cm²)' },
      { label: 'Maximum Temperature', value: 'Up to 800°C (1472°F)' },
      { label: 'Voltage', value: '120V, 240V, 480V AC' },
      { label: 'Insulation', value: 'Compacted MgO' },
      { label: 'Terminations', value: 'Swaged-in leads, crimped leads, post terminals' }
    ],
    applications: ['Plastic Injection Molding', 'Packaging Equipment', 'Hot Runner Molds', 'Medical Devices', 'Aerospace Components'],
    galleryImages: [
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
    ]
  },
  'space-panel-heater': {
    coreFeatures: [
      { title: 'Slim Profile', description: 'Flat design allows for easy installation in tight enclosures.' },
      { title: 'Radiant Heating', description: 'Provides consistent and gentle radiant heat to prevent condensation.' },
      { title: 'Moisture Protection', description: 'Safeguards sensitive electronic components from dampness and cold.' },
      { title: 'Energy Efficient', description: 'Low power consumption for continuous operation.' }
    ],
    technicalSpecifications: [
      { label: 'Material', value: 'Aluminized Steel, Stainless Steel' },
      { label: 'Wattage Range', value: '50W to 500W' },
      { label: 'Voltage', value: '110V / 230V AC' },
      { label: 'Mounting', value: 'Surface mount, DIN rail compatible' },
      { label: 'Operating Temperature', value: 'Up to 200°C surface temperature' }
    ],
    applications: ['Control Panels', 'Switchgear Enclosures', 'Telecommunication Cabinets', 'ATM Machines', 'Outdoor Kiosks']
  },
  'mica-band-heater': {
    coreFeatures: [
      { title: 'Economical Heating', description: 'Cost-effective solution for cylindrical surface heating.' },
      { title: 'Excellent Heat Transfer', description: 'Thin profile ensures rapid heat transfer to the application.' },
      { title: 'Versatile Clamping', description: 'Available with various clamping mechanisms for easy installation.' },
      { title: 'Custom Cutouts', description: 'Can be manufactured with holes and cutouts for sensors.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Rust-resistant Steel, Stainless Steel' },
      { label: 'Insulation', value: 'High-grade Muscovite / Phlogopite Mica' },
      { label: 'Maximum Temperature', value: 'Up to 450°C (840°F)' },
      { label: 'Watt Density', value: 'Up to 45 W/in² (7 W/cm²)' },
      { label: 'Voltage', value: 'Up to 480V' }
    ],
    applications: ['Plastic Extruders', 'Injection Molding Machines', 'Blow Molding', 'Blown Film Dies', 'Cylindrical Pipes']
  },
  'ceramic-band-heater': {
    coreFeatures: [
      { title: 'High Temperature Operation', description: 'Designed to operate at higher temperatures than mica band heaters.' },
      { title: 'Energy Conservation', description: 'Built-in ceramic fiber insulation reduces heat loss by up to 20%.' },
      { title: 'Flexible Design', description: 'Interlocking ceramic blocks provide flexibility for easy installation.' },
      { title: 'Radiant Heat Transfer', description: 'Transmits heat through both conduction and radiation.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Stainless Steel' },
      { label: 'Insulation', value: 'Ceramic Steatite Blocks & Ceramic Fiber' },
      { label: 'Maximum Temperature', value: 'Up to 800°C (1472°F)' },
      { label: 'Watt Density', value: 'Up to 45 W/in² (7 W/cm²)' },
      { label: 'Thickness', value: 'Approximately 12mm (1/2 inch)' }
    ],
    applications: ['Plastic Extrusion', 'Injection Molding', 'Pipe Heating', 'Chemical Reactors', 'High-Temp Cylinders']
  },
  'immersion-heaters': {
    coreFeatures: [
      { title: 'Direct Heating', description: '100% efficient direct heat transfer to liquids.' },
      { title: 'Corrosion Resistant', description: 'Available in various alloys to withstand harsh chemicals.' },
      { title: 'Integrated Controls', description: 'Can be supplied with built-in thermostats for precise control.' },
      { title: 'Easy Maintenance', description: 'Designed for easy removal and cleaning.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Copper, Stainless Steel, Incoloy, Titanium' },
      { label: 'Mounting', value: 'Threaded Plug, Flange, Over-the-side' },
      { label: 'Voltage', value: '120V to 600V, Single or 3-Phase' },
      { label: 'Wattage', value: 'From 1kW to 100kW+' },
      { label: 'Enclosure', value: 'NEMA 1, NEMA 4 (Moisture), NEMA 7 (Explosion Proof)' }
    ],
    applications: ['Water Heating', 'Oil Heating', 'Chemical Baths', 'Parts Washers', 'Brewing Equipment']
  },
  'cartridge-heaters': {
    coreFeatures: [
      { title: 'High Density Heating', description: 'Swaged construction allows for maximum heat transfer and high watt densities.' },
      { title: 'Precision Fit', description: 'Manufactured to tight tolerances for optimal fit in machined holes.' },
      { title: 'Internal Thermocouple', description: 'Available with built-in J or K type thermocouples.' },
      { title: 'Durable', description: 'Resistant to shock and vibration.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Stainless Steel 304/316, Incoloy 800' },
      { label: 'Diameters', value: '1/8" to 1" (Metric sizes available)' },
      { label: 'Maximum Temperature', value: 'Up to 800°C (1472°F)' },
      { label: 'Watt Density', value: 'Up to 300 W/in² (depending on fit and temp)' },
      { label: 'Lead Wires', value: 'Fiberglass, Teflon, Silicone Rubber' }
    ],
    applications: ['Hot Runner Molds', 'Packaging Jaws', 'Hot Stamping', 'Medical Equipment', 'Semiconductor Manufacturing']
  },
  'strip-heaters': {
    coreFeatures: [
      { title: 'Versatile Surface Heating', description: 'Ideal for clamp-on heating of flat surfaces.' },
      { title: 'Finned Options', description: 'Available with fins for efficient air heating.' },
      { title: 'Rugged Construction', description: 'Built to withstand industrial environments.' },
      { title: 'Customizable', description: 'Available in various lengths, widths, and termination styles.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Rust-resisting Iron, Stainless Steel' },
      { label: 'Insulation', value: 'Mica or Ceramic' },
      { label: 'Maximum Temperature', value: 'Up to 650°C (1200°F)' },
      { label: 'Widths', value: '1", 1.5", 2" standard' },
      { label: 'Terminations', value: 'Offset terminals, parallel terminals, lead wires' }
    ],
    applications: ['Ovens and Dryers', 'Dies and Molds', 'Tank Heating', 'Food Warming Cabinets', 'Air Heating']
  },
  'porcelain-heaters': {
    coreFeatures: [
      { title: 'High Dielectric Strength', description: 'Porcelain insulators provide excellent electrical insulation.' },
      { title: 'Open Coil Design', description: 'Allows for rapid heat transfer to surrounding air.' },
      { title: 'High Temperature', description: 'Capable of reaching very high operating temperatures.' },
      { title: 'Custom Configurations', description: 'Can be designed to fit specific duct or oven dimensions.' }
    ],
    technicalSpecifications: [
      { label: 'Insulator Material', value: 'High-grade Steatite Porcelain' },
      { label: 'Resistance Wire', value: 'NiCr 80/20 or FeCrAl' },
      { label: 'Maximum Temperature', value: 'Up to 1000°C (1832°F) for the wire' },
      { label: 'Mounting', value: 'Custom brackets and frames' }
    ],
    applications: ['Industrial Ovens', 'Furnaces', 'Duct Heaters', 'Kilns', 'Heat Treating']
  },
  'bobbin-heaters': {
    coreFeatures: [
      { title: 'Indirect Heating', description: 'Heats fluids without direct contact, preventing contamination.' },
      { title: 'Easy Replacement', description: 'Can be replaced without draining the tank.' },
      { title: 'Large Surface Area', description: 'Provides efficient heat transfer to the protective tube.' },
      { title: 'Durable', description: 'Ceramic bobbins withstand high temperatures.' }
    ],
    technicalSpecifications: [
      { label: 'Core Material', value: 'Refractory Ceramic Bobbins' },
      { label: 'Resistance Wire', value: 'NiCr 80/20' },
      { label: 'Protective Tube', value: 'Stainless Steel, Titanium, Glass, Quartz' },
      { label: 'Maximum Temperature', value: 'Up to 600°C (1112°F)' }
    ],
    applications: ['Chemical Baths', 'Electroplating', 'Water Heating', 'Oil Heating', 'Corrosive Liquids']
  },
  'alkaline-heaters': {
    coreFeatures: [
      { title: 'Corrosion Resistance', description: 'Specially designed sheaths to withstand alkaline solutions.' },
      { title: 'Direct Immersion', description: 'Provides highly efficient direct heating.' },
      { title: 'Robust Construction', description: 'Built for harsh industrial environments.' },
      { title: 'Customizable', description: 'Available in various shapes and wattages.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Stainless Steel 304/316, Mild Steel, Titanium' },
      { label: 'Watt Density', value: 'Low watt density to prevent chemical breakdown' },
      { label: 'Mounting', value: 'Over-the-side, Flanged, Threaded' }
    ],
    applications: ['Alkaline Cleaning Tanks', 'Degreasing Solutions', 'Plating Baths', 'Chemical Processing']
  },
  'finned-heaters': {
    coreFeatures: [
      { title: 'Increased Surface Area', description: 'Continuous fins maximize heat transfer to air or gases.' },
      { title: 'Efficient Convection', description: 'Ideal for forced air heating applications.' },
      { title: 'Durable', description: 'Fins are permanently attached to the sheath.' },
      { title: 'Versatile', description: 'Can be formed into various shapes.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Stainless Steel, Incoloy, Steel' },
      { label: 'Fin Material', value: 'Stainless Steel, Steel' },
      { label: 'Maximum Temperature', value: 'Up to 650°C (1200°F)' },
      { label: 'Fin Density', value: 'Typically 4 to 5 fins per inch' }
    ],
    applications: ['Duct Heaters', 'Load Banks', 'Ovens', 'Shrink Tunnels', 'Space Heaters']
  },
  'titanium-chemical-heater': {
    coreFeatures: [
      { title: 'Extreme Corrosion Resistance', description: 'Titanium sheath withstands highly corrosive chemicals.' },
      { title: 'Direct Heating', description: 'Efficient immersion heating for aggressive solutions.' },
      { title: 'Long Life', description: 'Resists pitting and chemical attack.' },
      { title: 'Safe Operation', description: 'Grounded construction for safety.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Pure Titanium' },
      { label: 'Watt Density', value: 'Typically 10-20 W/in² for chemical applications' },
      { label: 'Mounting', value: 'Over-the-side, L-shaped, Bottom mount' }
    ],
    applications: ['Acid Baths', 'Electroplating', 'Anodizing', 'Chemical Processing', 'Seawater Heating']
  },
  'thermocouples': {
    coreFeatures: [
      { title: 'Accurate Measurement', description: 'Provides precise temperature readings for process control.' },
      { title: 'Wide Temperature Range', description: 'Various types available for different temperature extremes.' },
      { title: 'Fast Response', description: 'Exposed or grounded junctions offer rapid response times.' },
      { title: 'Durable', description: 'Mineral insulated options for harsh environments.' }
    ],
    technicalSpecifications: [
      { label: 'Types', value: 'J, K, T, E, N, R, S, B' },
      { label: 'Sheath Material', value: 'Stainless Steel, Inconel, Ceramic' },
      { label: 'Junction', value: 'Grounded, Ungrounded, Exposed' },
      { label: 'Temperature Range', value: '-200°C to +1700°C (depending on type)' }
    ],
    applications: ['Furnaces', 'Ovens', 'Plastic Injection Molding', 'Food Processing', 'HVAC']
  },
  'duct-heating-system': {
    coreFeatures: [
      { title: 'Custom Designed', description: 'Engineered to fit specific duct dimensions and airflow requirements.' },
      { title: 'Uniform Heating', description: 'Ensures even temperature distribution across the airstream.' },
      { title: 'Integrated Controls', description: 'Can include built-in contactors, SCRs, and safety limits.' },
      { title: 'High Capacity', description: 'Capable of heating large volumes of air quickly.' }
    ],
    technicalSpecifications: [
      { label: 'Element Type', value: 'Finned Tubular, Open Coil' },
      { label: 'Frame Material', value: 'Galvanized Steel, Stainless Steel' },
      { label: 'Voltage', value: 'Up to 600V, 3-Phase' },
      { label: 'Safety Features', value: 'Primary and secondary thermal cutouts' }
    ],
    applications: ['HVAC Systems', 'Process Air Heating', 'Make-up Air', 'Drying Ovens', 'Environmental Chambers']
  },
  'infrared-heater': {
    coreFeatures: [
      { title: 'Non-Contact Heating', description: 'Heats objects directly without heating the surrounding air.' },
      { title: 'Rapid Response', description: 'Quick heat-up and cool-down times.' },
      { title: 'Energy Efficient', description: 'Directs heat exactly where it is needed.' },
      { title: 'Clean Heating', description: 'No air movement or combustion byproducts.' }
    ],
    technicalSpecifications: [
      { label: 'Emitter Type', value: 'Quartz Tube, Ceramic, Halogen' },
      { label: 'Wavelength', value: 'Short, Medium, or Long Wave' },
      { label: 'Maximum Temperature', value: 'Up to 2200°C (source temperature)' },
      { label: 'Reflector', value: 'Polished Aluminum or Gold' }
    ],
    applications: ['Paint Curing', 'Thermoforming', 'Shrink Packaging', 'Food Warming', 'Space Heating']
  },
  'rtd-sensors': {
    coreFeatures: [
      { title: 'High Precision', description: 'Offers superior accuracy and stability compared to thermocouples.' },
      { title: 'Linear Output', description: 'Provides a highly linear resistance-to-temperature relationship.' },
      { title: 'Repeatability', description: 'Excellent long-term stability and repeatability.' },
      { title: 'Standardized', description: 'Follows international standards (e.g., DIN EN 60751).' }
    ],
    technicalSpecifications: [
      { label: 'Element Type', value: 'Pt100, Pt1000 (Platinum)' },
      { label: 'Accuracy Class', value: 'Class A, Class B, 1/3 DIN' },
      { label: 'Temperature Range', value: '-200°C to +600°C' },
      { label: 'Wiring', value: '2-wire, 3-wire, or 4-wire configurations' }
    ],
    applications: ['Pharmaceuticals', 'Food & Beverage', 'Laboratories', 'HVAC', 'Precision Process Control']
  },
  'temperature-controllers': {
    coreFeatures: [
      { title: 'Precise Control', description: 'Advanced PID algorithms for accurate temperature maintenance.' },
      { title: 'Auto-Tuning', description: 'Automatically calculates optimal PID parameters for the process.' },
      { title: 'Dual Display', description: 'Shows both Process Value (PV) and Set Value (SV).' },
      { title: 'Multiple Inputs', description: 'Accepts various thermocouple and RTD inputs.' }
    ],
    technicalSpecifications: [
      { label: 'Control Modes', value: 'PID, ON/OFF, Manual' },
      { label: 'Input Types', value: 'J, K, T, E, Pt100, 4-20mA, 0-10V' },
      { label: 'Output Types', value: 'Relay, SSR Drive, 4-20mA' },
      { label: 'Size', value: '1/16 DIN, 1/8 DIN, 1/4 DIN' }
    ],
    applications: ['Plastic Extrusion', 'Packaging Machines', 'Ovens & Furnaces', 'Environmental Chambers', 'Food Processing']
  },
  'hose-pipe-heater': {
    coreFeatures: [
      { title: 'Flexible Heating', description: 'Wraps easily around pipes and hoses of various diameters.' },
      { title: 'Freeze Protection', description: 'Prevents fluids from freezing in cold environments.' },
      { title: 'Viscosity Maintenance', description: 'Keeps thick fluids flowing smoothly.' },
      { title: 'Moisture Resistant', description: 'Silicone rubber construction resists moisture and chemicals.' }
    ],
    technicalSpecifications: [
      { label: 'Material', value: 'Silicone Rubber, Fiberglass' },
      { label: 'Maximum Temperature', value: 'Up to 200°C (392°F)' },
      { label: 'Watt Density', value: 'Typically 2.5 to 5 W/in²' },
      { label: 'Control', value: 'Built-in thermostat or external controller' }
    ],
    applications: ['Chemical Transfer Lines', 'Food Processing Pipes', 'Water Lines', 'Oil Hoses', 'Adhesive Dispensing']
  },
  'geyser-heater': {
    coreFeatures: [
      { title: 'Rapid Water Heating', description: 'High-efficiency elements for quick hot water recovery.' },
      { title: 'Corrosion Resistant', description: 'Copper or stainless steel sheaths for long life in water.' },
      { title: 'Standard Fittings', description: 'Designed to fit standard domestic and commercial geysers.' },
      { title: 'Safe Operation', description: 'Built to strict electrical safety standards.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Copper, Incoloy, Stainless Steel' },
      { label: 'Wattage', value: '1kW to 4kW standard' },
      { label: 'Voltage', value: '230V AC' },
      { label: 'Mounting', value: 'Threaded Boss, Flange' }
    ],
    applications: ['Domestic Water Heaters', 'Commercial Boilers', 'Solar Water Heaters', 'Industrial Washing']
  },
  'coil-heaters': {
    coreFeatures: [
      { title: 'Miniature Design', description: 'Provides high heat in very tight spaces.' },
      { title: 'Formable', description: 'Can be coiled or formed into complex geometric shapes.' },
      { title: 'High Temperature', description: 'Capable of operating at very high temperatures.' },
      { title: 'Integrated Sensor', description: 'Available with built-in Type J or K thermocouples.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Stainless Steel, Nickel' },
      { label: 'Cross Section', value: 'Round, Square, Rectangular' },
      { label: 'Maximum Temperature', value: 'Up to 750°C (1382°F)' },
      { label: 'Insulation', value: 'Highly compacted MgO' }
    ],
    applications: ['Hot Runner Nozzles', 'Sprue Bushings', 'Packaging Jaws', 'Hot Metal Forming', 'Medical Devices']
  },
  'water-immersion-rod': {
    coreFeatures: [
      { title: 'Portable Heating', description: 'Lightweight and easy to use for heating small volumes of water.' },
      { title: 'Quick Heating', description: 'High wattage provides rapid boiling.' },
      { title: 'Safety Handle', description: 'Insulated handle prevents burns and electrical shocks.' },
      { title: 'Water Level Indicator', description: 'Markings ensure safe operation.' }
    ],
    technicalSpecifications: [
      { label: 'Sheath Material', value: 'Copper with Nickel Plating' },
      { label: 'Wattage', value: '1000W, 1500W, 2000W' },
      { label: 'Voltage', value: '230V AC' },
      { label: 'Safety', value: 'ISI Marked (or equivalent standard)' }
    ],
    applications: ['Domestic Water Heating', 'Bucket Heating', 'Small Batch Heating', 'Travel']
  },
  'casting-heaters': {
    coreFeatures: [
      { title: 'Uniform Heat Distribution', description: 'Cast-in design ensures excellent thermal conductivity and even heating.' },
      { title: 'High Mechanical Strength', description: 'Robust casting protects the heating element from physical damage.' },
      { title: 'Contamination Protection', description: 'Sealed design prevents ingress of plastics or chemicals.' },
      { title: 'Cooling Options', description: 'Can be cast with cooling tubes for precise temperature control.' }
    ],
    technicalSpecifications: [
      { label: 'Casting Material', value: 'Aluminum, Bronze, Iron' },
      { label: 'Maximum Temperature', value: 'Aluminum: 400°C, Bronze: 650°C' },
      { label: 'Machining', value: 'Precision machined to fit specific barrels or dies' },
      { label: 'Terminations', value: 'Terminal boxes, threaded studs, specialized plugs' }
    ],
    applications: ['Plastic Extruders', 'Injection Molding Barrels', 'Packaging Equipment', 'Food Processing', 'Semiconductor Manufacturing']
  },
  'pressure-transmitters': {
    coreFeatures: [
      { title: 'Accurate Monitoring', description: 'Provides precise measurement of system pressure.' },
      { title: 'Industrial Grade', description: 'Rugged construction for harsh environments.' },
      { title: 'Standard Output', description: '4-20mA or 0-10V output for easy integration with PLCs.' },
      { title: 'Wide Range', description: 'Available for various pressure ranges, from vacuum to high pressure.' }
    ],
    technicalSpecifications: [
      { label: 'Output Signal', value: '4-20mA (2-wire), 0-10V (3-wire)' },
      { label: 'Accuracy', value: '±0.5% FS or better' },
      { label: 'Process Connection', value: '1/4" NPT, 1/2" BSP, etc.' },
      { label: 'Wetted Parts', value: 'Stainless Steel 316L' }
    ],
    applications: ['Hydraulic Systems', 'Pneumatic Systems', 'HVAC', 'Process Control', 'Pump Monitoring']
  },
  'solid-state-relays': {
    coreFeatures: [
      { title: 'No Moving Parts', description: 'Ensures long life and reliable operation without mechanical wear.' },
      { title: 'Zero-Cross Switching', description: 'Minimizes electrical noise and EMI.' },
      { title: 'Fast Switching', description: 'Ideal for high-frequency temperature control (e.g., with PID).' },
      { title: 'Silent Operation', description: 'No clicking noise compared to mechanical contactors.' }
    ],
    technicalSpecifications: [
      { label: 'Control Voltage', value: '3-32V DC or 90-280V AC' },
      { label: 'Load Voltage', value: '24-480V AC' },
      { label: 'Load Current', value: '10A to 100A+' },
      { label: 'Isolation', value: 'Optically isolated' }
    ],
    applications: ['Heater Control', 'Ovens & Furnaces', 'Plastic Machinery', 'Packaging Equipment', 'Lighting Control']
  },
  'scr-power-controllers': {
    coreFeatures: [
      { title: 'Stepless Power Regulation', description: 'Provides smooth and precise control of power to the heater.' },
      { title: 'Extends Heater Life', description: 'Minimizes thermal shock by avoiding full ON/OFF cycles.' },
      { title: 'High Accuracy', description: 'Works seamlessly with PID controllers for exact temperature maintenance.' },
      { title: 'Soft Start', description: 'Limits inrush current to protect elements.' }
    ],
    technicalSpecifications: [
      { label: 'Control Input', value: '4-20mA, 0-10V, Potentiometer' },
      { label: 'Firing Modes', value: 'Phase Angle, Zero-Cross (Burst Firing)' },
      { label: 'Load Current', value: '25A to 500A+' },
      { label: 'Voltage', value: 'Single Phase or Three Phase' }
    ],
    applications: ['High-Power Heaters', 'Glass Melting', 'Heat Treating Furnaces', 'Semiconductor Manufacturing', 'Infrared Heating']
  },
  'moti-spring-element': {
    coreFeatures: [
      { title: 'High Durability', description: 'Robust coiled spring design withstands mechanical stress.' },
      { title: 'Excellent Heat Transfer', description: 'Open coil design allows for rapid heat dissipation.' },
      { title: 'Customizable', description: 'Can be stretched and formed to fit specific grooves or channels.' },
      { title: 'High Temperature', description: 'Constructed from high-grade resistance wire.' }
    ],
    technicalSpecifications: [
      { label: 'Wire Material', value: 'NiCr 80/20, Kanthal (FeCrAl)' },
      { label: 'Wire Diameter', value: 'Customizable based on wattage' },
      { label: 'Coil Diameter', value: 'Customizable' },
      { label: 'Maximum Temperature', value: 'Up to 1100°C (depending on wire)' }
    ],
    applications: ['Industrial Furnaces', 'Kilns', 'Air Heaters', 'Custom Heating Elements', 'Ovens']
  },
  'heating-mantle': {
    coreFeatures: [
      { title: 'Uniform Heating', description: 'Applies heat evenly to the curved surface of flasks.' },
      { title: 'Safe Operation', description: 'Fiberglass insulation prevents direct contact with the heating element.' },
      { title: 'Precise Control', description: 'Often equipped with built-in or external temperature controllers.' },
      { title: 'Durable Housing', description: 'Sturdy outer casing protects the mantle.' }
    ],
    technicalSpecifications: [
      { label: 'Capacity', value: '50ml to 20 Liters+' },
      { label: 'Maximum Temperature', value: 'Up to 450°C' },
      { label: 'Heating Element', value: 'Nichrome wire woven into fiberglass' },
      { label: 'Housing', value: 'Aluminum or Mild Steel with powder coating' }
    ],
    applications: ['Laboratory Distillation', 'Chemical Reactions', 'Extraction Processes', 'Boiling Liquids', 'Research & Development']
  },
  'glass-infrared-heater': {
    coreFeatures: [
      { title: 'Rapid Heating', description: 'Reaches operating temperature in seconds.' },
      { title: 'High Efficiency', description: 'Transmits up to 90% of energy as infrared heat.' },
      { title: 'Clean Operation', description: 'Quartz glass prevents contamination of the process.' },
      { title: 'Targeted Heating', description: 'Can be focused using reflectors.' }
    ],
    technicalSpecifications: [
      { label: 'Tube Material', value: 'Clear or Translucent Quartz Glass' },
      { label: 'Wavelength', value: 'Short or Medium Wave' },
      { label: 'Filament', value: 'Tungsten or Carbon' },
      { label: 'Maximum Temperature', value: 'Filament temp up to 2200°C' }
    ],
    applications: ['Paint Drying', 'Plastic Thermoforming', 'Paper Drying', 'Food Warming', 'Shrink Wrapping']
  },
  'ceramic-infrared-heater': {
    coreFeatures: [
      { title: 'Long Operating Life', description: 'Durable ceramic construction ensures years of reliable service.' },
      { title: 'Consistent Heating', description: 'Provides steady, long-wave infrared radiation.' },
      { title: 'Energy Efficient', description: 'Glazed surface protects against moisture and improves efficiency.' },
      { title: 'Standard Sizes', description: 'Available in industry-standard dimensions for easy replacement.' }
    ],
    technicalSpecifications: [
      { label: 'Material', value: 'Glazed Ceramic' },
      { label: 'Wavelength', value: 'Long Wave (2 to 10 microns)' },
      { label: 'Maximum Surface Temp', value: 'Up to 700°C' },
      { label: 'Wattage', value: '150W to 1000W standard' }
    ],
    applications: ['Thermoforming', 'Vacuum Forming', 'Curing Coatings', 'Animal Enclosure Heating', 'Saunas']
  }
};
`;

fs.writeFileSync(path.join(__dirname, 'src', 'data', 'productDetails.ts'), data);
console.log('File created successfully.');
