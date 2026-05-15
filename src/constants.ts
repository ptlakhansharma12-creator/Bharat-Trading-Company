export const PRODUCT_CATEGORIES = [
  'All',
  'Band Heaters',
  'Immersion Heaters',
  'Industrial Heaters',
  'Sensors & Controls'
];

export const PRODUCTS = [
  {
    id: 'space-panel-heater',
    category: 'Industrial Heaters',
    name: 'Space Panel Heater',
    description: 'Flat panel heaters designed for efficient space heating in industrial enclosures and control panels.',
    longDescription: 'Space panel heaters are specifically designed to prevent condensation and maintain optimal temperatures within industrial control panels and enclosures. These heaters feature a slim profile and high-quality heating elements that provide consistent radiant heat. They are essential for protecting sensitive electronic components from moisture and extreme cold, ensuring reliable operation of your control systems.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Slim Profile', 'Easy Mounting', 'Corrosion Resistant'],
    specifications: [
      { label: 'Max Watt Density', value: '15 W/in² (2.3 W/cm²)' },
      { label: 'Voltage Range', value: '110V to 480V AC (Single Phase)' },
      { label: 'Sheath Material', value: 'Aluminized Steel / SS 304' },
      { label: 'Insulation Resistance', value: '> 1000 MΩ (Cold)' },
      { label: 'Max Operating Temp', value: '350°C (662°F)' },
      { label: 'Dielectric Strength', value: '1500V AC for 1 minute' },
      { label: 'Leakage Current', value: '< 0.5mA at cold state' },
      { label: 'Mounting Style', value: 'Surface Mount / DIN Rail clips' }
    ],
    applications: ['Control Panel Heating', 'Condensation Prevention', 'Enclosure Heating', 'Switchgear Cabinets', 'Telecommunication Boxes']
  },
  {
    id: 'hd-heater',
    category: 'Industrial Heaters',
    name: 'H D Heater (High Density)',
    description: 'High-density heating elements for applications requiring intense heat in compact spaces.',
    longDescription: 'Our High Density (H D) heaters are engineered for applications that demand high watt densities and extreme temperatures. These heaters utilize advanced manufacturing techniques to pack more heating power into smaller volumes. They are perfect for high-speed packaging, plastic processing, and specialized scientific equipment where space is at a premium but thermal performance cannot be compromised.',
    image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['High Watt Density', 'Excellent Thermal Conductivity', 'Long Life Span'],
    specifications: [
      { label: 'Max Watt Density', value: 'Up to 100 W/in² (15.5 W/cm²)' },
      { label: 'Max Temperature', value: 'Up to 800°C (1472°F)' },
      { label: 'Sheath Material', value: 'Incoloy 800 / SS 316 / SS 304' },
      { label: 'Insulation', value: 'High Purity Compacted MgO' },
      { label: 'Wattage Tolerance', value: '+5%, -10%' },
      { label: 'Resistance Tolerance', value: '+10%, -5%' },
      { label: 'Diameter Tolerance', value: '± 0.002 inches' },
      { label: 'Internal Thermocouple', value: 'Optional Type J or K' }
    ],
    applications: ['Plastic Extrusion', 'Hot Runner Moulds', 'Packaging Machinery', 'Medical Equipment', 'Analytical Instruments']
  },
  {
    id: 'mica-band-heater',
    category: 'Band Heaters',
    name: 'Mica Band Heater',
    description: 'Reliable and cost-effective band heaters using high-grade mica insulation.',
    longDescription: 'Mica band heaters are a proven solution for heating cylindrical surfaces like barrels and nozzles of injection molding machines. They consist of a resistance ribbon wound around a mica sheet, insulated by another mica sheet, and encased in a metal sheath. These heaters offer a balance of performance and cost-effectiveness, providing quick heat-up times and uniform heat distribution for standard industrial processes.',
    image: 'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Cost Effective', 'Fast Heat-up', 'Customizable Terminals'],
    specifications: [
      { label: 'Max Operating Temp', value: 'Up to 350°C (662°F)' },
      { label: 'Max Watt Density', value: 'Up to 25 W/in² (3.9 W/cm²)' },
      { label: 'Voltage Options', value: '120V / 240V / 480V AC' },
      { label: 'Sheath Material', value: 'Aluminized Steel / SS 304' },
      { label: 'Insulation', value: 'High-Temp Muscovite / Phlogopite Mica' },
      { label: 'Thickness', value: '3mm to 5mm' },
      { label: 'Clamping Mechanism', value: 'Barrel Nuts / Flange / Spring Loaded' },
      { label: 'Termination Options', value: 'Screw Terminals / Braided Leads / Plugs' }
    ],
    applications: ['Injection Moulding Barrels', 'Blow Moulding Machines', 'Extruder Barrels', 'Pipe Heating', 'Drum Heating']
  },
  {
    id: 'ceramic-band-heater',
    category: 'Band Heaters',
    name: 'Ceramic Band Heater',
    description: 'High-temperature band heaters with ceramic fiber insulation for superior efficiency.',
    longDescription: 'Ceramic band heaters are designed for higher temperature applications and greater energy efficiency compared to mica heaters. They feature interlocking ceramic tiles that house the heating coils, providing excellent insulation and reducing heat loss to the environment. This design allows for higher watt densities and operating temperatures, making them ideal for high-performance extrusion and molding processes.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Energy Efficient', 'High Temp Capability', 'Reduced Heat Loss'],
    specifications: [
      { label: 'Max Operating Temp', value: 'Up to 650°C (1200°F)' },
      { label: 'Max Watt Density', value: 'Up to 45 W/in² (7 W/cm²)' },
      { label: 'Voltage Options', value: '120V / 240V / 480V AC' },
      { label: 'Heating Element', value: 'NiCr 80/20 Wire' },
      { label: 'Insulation', value: 'Steatite Ceramic Tiles + Ceramic Fiber' },
      { label: 'Sheath Material', value: 'Perforated Stainless Steel (SS 304)' },
      { label: 'Energy Savings', value: 'Up to 20% compared to Mica' },
      { label: 'Flexibility', value: 'Articulating ceramic blocks for easy installation' }
    ],
    applications: ['High-Temp Extrusion', 'Blown Film Dies', 'Injection Moulding', 'Chemical Reactors']
  },
  {
    id: 'immersion-heaters',
    category: 'Immersion Heaters',
    name: 'Immersion Heaters',
    description: 'High-efficiency heaters designed for direct immersion in liquids like water, oil, and chemical solutions.',
    longDescription: 'Our industrial immersion heaters are engineered for high-performance heating of liquids. They feature robust construction with high-grade heating elements encased in protective sheaths. Ideal for tanks, pressurized vessels, and industrial vats, these heaters provide rapid heat transfer and precise temperature control. Available in various mounting options including flange, screw plug, and over-the-side designs.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Stainless Steel/Copper Sheath', 'Adjustable Thermostat', 'Flange or Screw Plug Mounting'],
    specifications: [
      { label: 'Power Range', value: '1kW to 500kW' },
      { label: 'Voltage Range', value: '110V to 600V (Single / Three Phase)' },
      { label: 'Sheath Materials', value: 'SS 304, SS 316, Incoloy 800/840, Copper, Titanium' },
      { label: 'Mounting Types', value: 'Flange (ANSI 2" to 14"), Screw Plug (1" to 2.5" NPT)' },
      { label: 'Max Temperature', value: 'Up to 800°C (Depending on liquid)' },
      { label: 'Terminal Enclosure', value: 'NEMA 1, NEMA 4 (Moisture), NEMA 7 (Explosion Proof)' },
      { label: 'Control Options', value: 'Built-in Thermostat / RTD / Thermocouple' }
    ],
    applications: ['Water & Water-Based Solutions', 'Viscous Oils & Lube Oils', 'Chemical Baths', 'Parts Cleaning Solutions', 'Boiler Systems']
  },
  {
    id: 'tubular-heaters',
    category: 'Industrial Heaters',
    name: 'Tubular Heaters',
    description: 'Versatile heating elements used for air, liquid, and surface heating in various industrial processes.',
    longDescription: 'Tubular heating elements are the most versatile and widely used source of electric heat for industrial, commercial, and scientific applications. They can be designed in a wide range of electrical ratings, diameters, lengths, terminations, and sheath materials. These elements can be formed into virtually any shape, allowing for easy integration into existing machinery or custom-built systems.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Custom Bending', 'High Temperature Resistance', 'Uniform Heat Distribution'],
    specifications: [
      { label: 'Tube Diameters', value: '6.5mm, 8.0mm, 11.0mm, 14.0mm, 16.0mm' },
      { label: 'Voltage Options', value: '110V to 480V AC' },
      { label: 'Watt Density', value: 'Dependent on application (up to 120 W/in²)' },
      { label: 'Sheath Alloys', value: 'Incoloy 800, Incoloy 840, SS 316, SS 304, Copper' },
      { label: 'Max Cold Length', value: 'Customizable up to 6000mm overall' },
      { label: 'Dielectric Strength', value: '1500V AC' },
      { label: 'Formations', value: 'U-Shape, W-Shape, Coiled, Custom Geometry' }
    ],
    applications: ['Forced Air Ovens', 'Radiant Heating Panels', 'Immersion Heating Systems', 'Defrosting Equipment', 'Mould & Die Heating']
  },
  {
    id: 'cartridge-heaters',
    category: 'Industrial Heaters',
    name: 'Cartridge Heaters',
    description: 'High-density heaters providing localized heat for molds, dies, and platens.',
    longDescription: 'Cartridge heaters are high-watt density elements designed for insertion into holes drilled in metal parts. They provide concentrated heat in a compact space, making them ideal for heavy-duty applications like plastic molding, packaging equipment, and hot plates. Our heaters feature precision-ground diameters for maximum heat transfer and long service life.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
    features: ['Precision Fit', 'High Watt Density', 'Internal Thermocouple Options'],
    specifications: [
      { label: 'Diameters', value: '3mm to 32mm / 1/8" to 1-1/4"' },
      { label: 'Voltage Options', value: '12V, 24V, 120V, 240V, 480V' },
      { label: 'Watt Density', value: 'Up to 200 W/in² (31 W/cm²)' },
      { label: 'Dimensional Tolerance', value: '-0.02mm to -0.06mm for precision fit' },
      { label: 'Max Sheath Temp', value: 'Up to 800°C (1472°F)' },
      { label: 'Internal Thermocouple', value: 'Grounded / Ungrounded (Type J or K)' },
      { label: 'Lead Protection', value: 'Fiberglass, Silicone, SS Braid, Armor Cable' }
    ],
    applications: ['Hot Runner Manifolds', 'Die Blocks', 'Packaging Jaws', '3D Printer Hot Ends', 'Medical Analyzers']
  },
  {
    id: 'strip-heaters',
    category: 'Industrial Heaters',
    name: 'Strip Heaters',
    description: 'Flat heating elements ideal for surface heating, food warming, and space heating applications.',
    longDescription: 'Strip heaters are versatile flat heating elements used in a variety of surface heating applications. They can be bolted or clamped to flat surfaces or used for air heating in convection ovens. Available with or without fins, these heaters provide reliable performance and are easy to install in both new and existing equipment.',
    image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Easy Installation', 'Finned Options for Air Heating', 'Robust Design'],
    specifications: [
      { label: 'Standard Widths', value: '25mm, 38mm, 50mm' },
      { label: 'Max Length', value: 'Up to 1500mm' },
      { label: 'Max Watt Density', value: 'Mica: 30 W/in² | Ceramic: 45 W/in²' },
      { label: 'Max Surface Temp', value: 'Up to 650°C (1200°F) for Ceramic' },
      { label: 'Sheath Material', value: 'Aluminized Steel, SS 304, SS 316' },
      { label: 'Fin Options', value: 'MS or SS Fins for enhanced air convection' },
      { label: 'Termination', value: 'Offset Studs, Parallel Studs, Lead Wires' }
    ],
    applications: ['Hopper Heating', 'Food Warming Cabinets', 'Incubators', 'Packaging Sealing Bars', 'Duct Air Heating']
  },
  {
    id: 'porcelain-heaters',
    category: 'Industrial Heaters',
    name: 'Porcelain Heaters',
    description: 'Durable, high-quality porcelain heating elements known for efficiency and long lifespan.',
    longDescription: 'The Airex Porcelain Heater uses a durable, high-quality element that is known for its efficiency and long lifespan. The porcelain heating element allows the heater to heat up quickly, providing almost instant results. They are compact, lightweight, and easy to install. Extensively used in ovens and tanks where draining cannot be done to change the heaters. Constructed using several refractory ceramic blocks assembled together to the required length.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Quick Heat-up', 'Compact & Lightweight', 'Durable Ceramic Blocks'],
    specifications: [
      { label: 'Diameter Range', value: '32mm, 38mm, 45mm, 50mm' },
      { label: 'Max Assembly Length', value: 'Up to 2000mm (80 inches)' },
      { label: 'Voltage Rating', value: '110V to 480V AC (Single/Three Phase)' },
      { label: 'Element Core', value: 'Steatite Refractory Ceramic Blocks' },
      { label: 'Resistance Wire', value: 'High-Grade NiCr 80/20 Open Coil' },
      { label: 'Thermal Shock Resistance', value: 'Excellent' },
      { label: 'Dielectric Strength', value: '2000V AC' }
    ],
    applications: ['Water & Oil Storage Tanks', 'Alkaline Baths', 'Air Ovens', 'Radiant Tube Systems', 'Galvanizing Plants']
  },
  {
    id: 'bobbin-heaters',
    category: 'Industrial Heaters',
    name: 'Bobbin Heaters',
    description: 'High-quality stainless steel bobbin immersion heaters for furnace and bath heating.',
    longDescription: 'Bobbin Heaters are exclusively designed and engineered to meet the demand for energy preservation and to improve operational efficiency. Made using high-quality stainless steel tubes, these heaters offer high flexibility, excellent heat transfer properties, and a supreme-quality heat source. They are energy efficient as 100% of the heat generated is within the solution, making them ideal for furnace heating, water baths, and salt baths.',
    image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['100% Heat Efficiency', 'Low-cost Installation', 'Ease of Maintenance'],
    specifications: [
      { label: 'Tube Outer Diameter', value: '35mm to 65mm' },
      { label: 'Tube Material', value: 'SS 304, SS 316, Titanium, Quartz' },
      { label: 'Max Operating Temp', value: 'Furnace heating up to 800°C' },
      { label: 'Voltage Options', value: '220V / 380V / 415V / 440V AC' },
      { label: 'Terminal Box', value: 'IP55 / IP65 Waterproof & Dustproof' },
      { label: 'Maintenance', value: 'Replaceable without draining tank' }
    ],
    applications: ['Industrial Furnaces', 'Chemical Plating Baths', 'Bitumen Heating', 'Salt Baths', 'Vapor Degreasers']
  },
  {
    id: 'alkaline-heaters',
    category: 'Industrial Heaters',
    name: 'Alkaline Heaters',
    description: 'Corrosion-resistant heating elements designed for alkaline cleaning solutions and chemical baths.',
    longDescription: 'Alkaline Heaters are made from Chrome Nickel Steel tubes and are used for most alkaline cleaning solutions that are corrosive to mild steel. They offer excellent corrosion-resistant properties for most plating solutions and can also be used for solutions containing Nitric, Phosphoric, and Chromic acids. Designed to be mounted on the vessel\'s sides, they come with a junction box that makes it simple to terminate the power line.',
    image: 'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Corrosion Resistant', 'Easy Side Mounting', 'Tamper-proof Packing'],
    specifications: [
      { label: 'Sheath Material', value: 'Titanium / SS 316L / Lead Clad' },
      { label: 'Voltage', value: '220V to 480V (1-Ph or 3-Ph)' },
      { label: 'Watt Density', value: 'Low density (15-25 W/in²) to prevent scaling' },
      { label: 'Mounting Style', value: 'Over-the-side / L-Shaped / Bottom Mount' },
      { label: 'Protection', value: 'Optional liquid level sensor' },
      { label: 'Enclosure Rating', value: 'NEMA 4X (Corrosion Resistant)' }
    ],
    applications: ['Alkaline Cleaners', 'Anodizing Tanks', 'Acid Plating Baths', 'Chemical Milling', 'Electroplating']
  },
  {
    id: 'finned-heaters',
    category: 'Industrial Heaters',
    name: 'Finned Heaters',
    description: 'Rugged finned air heaters for rapid and uniform heat transfer in forced convection applications.',
    longDescription: 'Finned heaters are designed for rapid and uniform heat transfer for forced convection air heating. The fins significantly increase the surface area, allowing for quicker heat transfer to air and the placement of more power in areas that would otherwise be difficult to access. Extremely rugged with low capital costs and negligible maintenance, they are ideal for forced air ducts, dryers, ovens, and load bank resistors.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Increased Surface Area', 'Rapid Heat Transfer', 'Rugged & Low Maintenance'],
    specifications: [
      { label: 'Element Diameter', value: '8mm, 11mm, 14mm' },
      { label: 'Fin Dimension', value: '35mm to 50mm Continuous Spiral Fins' },
      { label: 'Sheath Material', value: 'SS 304, SS 316, Incoloy 800' },
      { label: 'Fin Material', value: 'MS (Zinc Plated), SS 304' },
      { label: 'Max Air Velocity', value: 'Up to 25 m/s' },
      { label: 'Watt Density', value: 'Up to 40 W/in² (depending on airflow)' },
      { label: 'Terminals', value: 'Threaded M4/M6 Studs with Ceramic Insulators' }
    ],
    applications: ['HVAC Duct Heating', 'Industrial Drying Ovens', 'Load Banks', 'Dehumidifiers', 'Shrink Tunnels']
  },
  {
    id: 'titanium-chemical-heater',
    category: 'Industrial Heaters',
    name: 'Titanium Chemical Heater',
    description: 'High-quality titanium heating elements designed for durability and energy efficiency in chemical applications.',
    longDescription: 'Airex Heaters is a prominent Titanium Heater manufacturer specializing in the production of high-quality heating elements. Our titanium heaters cater to various industrial needs, from metal plating to aquaculture. They are energy efficient, highly accurate due to remote sensor placement, and extremely durable owing to the premium titanium material used in manufacturing.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
    features: ['Energy Efficient', 'High Accuracy', 'Extreme Durability'],
    specifications: [
      { label: 'Sheath Material', value: 'Pure Titanium Grade 2' },
      { label: 'Max Operating Temp', value: 'Up to 150°C in aggressive chemicals' },
      { label: 'Watt Density', value: 'Max 25 W/in² to prevent chemical breakdown' },
      { label: 'Corrosion Resistance', value: 'Excellent against chlorides and acids' },
      { label: 'Terminal Box', value: 'PP / PVC Vapor Tight Enclosure' }
    ],
    applications: ['Electroplating Tanks', 'Seawater Heating', 'Acid Baths', 'PCB Manufacturing']
  },
  {
    id: 'thermocouples',
    category: 'Sensors & Controls',
    name: 'Temperature Sensors',
    description: 'Precision thermocouples and RTDs for accurate temperature monitoring and control.',
    longDescription: 'Accurate temperature measurement is critical for industrial process control. We offer a comprehensive range of thermocouples and Resistance Temperature Detectors (RTDs) designed for high accuracy and durability. Our sensors are available in various configurations to suit different temperature ranges, environmental conditions, and mounting requirements.',
    image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&q=80&w=800',
    features: ['J, K, T, E Types', 'Mineral Insulated', 'Fast Response Time'],
    specifications: [
      { label: 'Sensor Types', value: 'Thermocouple: J, K, T, E, R, S, B | RTD: PT100, PT1000' },
      { label: 'Probe Diameter', value: '0.5mm to 12.7mm' },
      { label: 'Temp Range', value: '-200°C to +1700°C (Type dependent)' },
      { label: 'Accuracy Class', value: 'Class A, Class B, 1/3 DIN (RTD), Standard/Special Limits (TC)' },
      { label: 'Junction Type', value: 'Grounded, Ungrounded, Exposed' },
      { label: 'Sheath Material', value: 'SS 316, Inconel 600, Ceramic Alumina' },
      { label: 'Lead Wire Insulation', value: 'Fiberglass, Teflon, SS Braided, PVC' }
    ],
    applications: ['Plastics Processing', 'Furnaces & Kilns', 'Food & Beverage', 'Medical Autoclaves', 'Semiconductor Processing']
  },
  {
    id: 'scr-power-controllers',
    category: 'Sensors & Controls',
    name: 'SCR Power Controllers',
    description: 'Precision thyristor (SCR) power controllers for smooth, stepless power regulation of resistive heating loads.',
    longDescription: 'Precision thyristor (SCR) power controllers for smooth, stepless power regulation of resistive heating loads. They extend heater life by minimizing thermal shock and provide highly accurate temperature control when paired with a PID controller.',
    image: 'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
    features: ['Stepless Power Regulation', 'Extends Heater Life', 'Precision Control'],
    specifications: [
      { label: 'Current Rating', value: '10A to 1200A' },
      { label: 'Control Method', value: 'Phase Angle / Zero-Cross Burst Firing' },
      { label: 'Input Signal', value: '4-20mA, 0-10VDC, Potentiometer' },
      { label: 'Cooling', value: 'Natural Convection / Forced Fan Cooling' },
      { label: 'Protections', value: 'I²t Fuses, Over-temp, Short-circuit' }
    ],
    applications: ['Glass Furnaces', 'Extrusion Zones', 'High-Power Electric Ovens']
  },
  {
    id: 'sterilizer-elements',
    category: 'Immersion Heaters',
    name: 'Sterilizer Elements',
    description: 'High-grade stainless steel heating elements specifically designed for medical and industrial sterilizers/autoclaves.',
    longDescription: 'Sterilizer heating elements are engineered to withstand the high pressure and corrosive environments inside medical and laboratory autoclaves. Constructed from premium SS 316L or Incoloy, these heaters ensure rapid water boiling and steam generation, crucial for meeting stringent sterilization cycle times.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    features: ['Corrosion Resistant', 'Rapid Steam Generation', 'High Pressure Tested'],
    specifications: [
      { label: 'Sheath Material', value: 'SS 316L / Incoloy 825' },
      { label: 'Power Range', value: '2kW to 18kW' },
      { label: 'Voltage', value: '220V / 415V AC' },
      { label: 'Mounting Style', value: 'Brass/SS Threaded Flange' },
      { label: 'Pressure Rating', value: 'Tested up to 40 PSI' }
    ],
    applications: ['Medical Autoclaves', 'Laboratory Sterilizers', 'Surgical Instruments Cleaning']
  },
  {
    id: 'coffee-machine-element',
    category: 'Immersion Heaters',
    name: 'Coffee Machine Element',
    description: 'Compact and efficient heating elements designed for commercial espresso machines and coffee boilers.',
    longDescription: 'Our coffee machine heating elements are designed for rapid heat-up and continuous operation in commercial cafe environments. Made with food-grade copper or stainless steel, they provide consistent water temperatures essential for the perfect espresso extraction.',
    image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800',
    features: ['Food Grade Material', 'Fast Heat Recovery', 'Scale Resistant'],
    specifications: [
      { label: 'Sheath Material', value: 'Copper / SS 304' },
      { label: 'Power Range', value: '1000W to 4500W' },
      { label: 'Voltage', value: '110V / 230V AC' },
      { label: 'Base Plate', value: 'Brass / Stainless Steel' }
    ],
    applications: ['Commercial Espresso Machines', 'Vending Machines', 'Hot Water Dispensers']
  },
  {
    id: 'industrial-water-heater',
    category: 'Immersion Heaters',
    name: 'Industrial Water Heater',
    description: 'Heavy-duty water immersion heaters for large-scale industrial water heating tanks and boilers.',
    longDescription: 'Designed for bulk water heating in industrial settings. These heavy-duty immersion heaters feature built-in thermowells for temperature control and robust flange mounts for secure installation in large capacity tanks.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    features: ['Heavy Duty Construction', 'Built-in Thermowell', 'High Capacity Heating'],
    specifications: [
      { label: 'Power Range', value: '3kW to 100kW' },
      { label: 'Voltage', value: '220V / 415V (3 Phase)' },
      { label: 'Sheath Material', value: 'Copper / SS 304 / SS 316' },
      { label: 'Mounting', value: 'BSP Thread / ANSI Flange' }
    ],
    applications: ['Industrial Boilers', 'Process Water Tanks', 'Commercial Laundries']
  },
  {
    id: 'washing-machine-elements',
    category: 'Immersion Heaters',
    name: 'Washing Machine Elements',
    description: 'Durable heating elements equipped with thermal fuses for commercial and domestic washing machines.',
    longDescription: 'These specialized elements are designed for the harsh chemical environment of washing machines. They feature an integrated thermal fuse for safety and a high-quality rubber seal to prevent leaks under drum agitation.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
    features: ['Integrated Thermal Fuse', 'Detergent Resistant', 'Leak-proof Seal'],
    specifications: [
      { label: 'Sheath Material', value: 'Incoloy 800' },
      { label: 'Power Range', value: '1500W to 3000W' },
      { label: 'Safety Feature', value: 'NTC Thermistor / Thermal Cutout' },
      { label: 'Seal Material', value: 'EPDM Rubber' }
    ],
    applications: ['Commercial Laundromats', 'Domestic Washing Machines', 'Dishwashers']
  },
  {
    id: 'oil-immersion-heater',
    category: 'Immersion Heaters',
    name: 'Oil Immersion Heater',
    description: 'Low watt density heaters specifically designed to heat viscous oils without causing carbonization or degradation.',
    longDescription: 'Heating oil requires specialized low watt density elements to prevent the oil from burning (coking) on the heater sheath. Our oil immersion heaters ensure gentle, uniform heat transfer, maintaining the integrity and viscosity of lube oils, hydraulic fluids, and thermal thermic fluids.',
    image: 'https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800',
    features: ['Low Watt Density', 'Prevents Oil Coking', 'Thermostatic Control'],
    specifications: [
      { label: 'Watt Density', value: '10 to 15 W/in² (max)' },
      { label: 'Sheath Material', value: 'Mild Steel / SS 304' },
      { label: 'Power Range', value: '1kW to 50kW' },
      { label: 'Enclosure', value: 'IP55 / Explosion-proof optional' }
    ],
    applications: ['Thermic Fluid Heaters', 'Hydraulic Oil Reservoirs', 'Lube Oil Consoles']
  },
  {
    id: 'glass-heater',
    category: 'Industrial Heaters',
    name: 'Glass Heater (Quartz)',
    description: 'Infrared quartz glass tube heaters for rapid, non-contact radiant heating.',
    longDescription: 'Quartz glass heaters emit medium-wave infrared radiation, making them highly effective for rapid surface heating, drying, and curing. The transparent quartz tube provides excellent thermal shock resistance and instant heat-up/cool-down times.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    features: ['Instant Heat', 'Non-Contact Radiant Heat', 'High Efficiency'],
    specifications: [
      { label: 'Tube Material', value: 'Fused Quartz Glass' },
      { label: 'Heating Wire', value: 'NiCr 80/20 Open Coil' },
      { label: 'Operating Temp', value: 'Up to 900°C' },
      { label: 'Wavelength', value: 'Medium Wave Infrared' }
    ],
    applications: ['Paint Baking', 'Paper Drying', 'Shrink Packaging', 'Thermoforming']
  },
  {
    id: 'cooking-coil-heater',
    category: 'Industrial Heaters',
    name: 'Cooking Coil Heater',
    description: 'Spiral formed tubular heating elements for commercial electric stoves and hot plates.',
    longDescription: 'Cooking coil heaters are robust, spiral-formed elements designed for direct contact with cooking vessels. They offer high mechanical strength and rapid heat transfer for commercial kitchens and heavy-duty electric stoves.',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
    features: ['Flattened Top Surface', 'High Mechanical Strength', 'Rapid Heat Transfer'],
    specifications: [
      { label: 'Sheath Material', value: 'Incoloy / SS 304' },
      { label: 'Power Range', value: '1000W to 3000W' },
      { label: 'Shape', value: 'Spiral / Concentric Rings' },
      { label: 'Terminals', value: 'Ceramic Block / Plug-in' }
    ],
    applications: ['Commercial Electric Stoves', 'Hot Plates', 'Industrial Kitchens']
  },
  {
    id: 'electric-bhatti',
    category: 'Industrial Heaters',
    name: 'Electric Bhatti Heater',
    description: 'Heavy-duty electric heating systems designed as a clean alternative to traditional gas/coal bhattis for commercial catering.',
    longDescription: 'Electric Bhatti heaters are designed for massive bulk cooking and sweet manufacturing. They replace traditional gas or coal fire pits with highly efficient, pollution-free electric tubular elements cast in iron or mounted securely under heavy-duty griddles.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800',
    features: ['Pollution Free Cooking', 'Heavy Duty Casting', 'Bulk Cooking Capacity'],
    specifications: [
      { label: 'Power Range', value: '5kW to 25kW' },
      { label: 'Voltage', value: '415V (3 Phase)' },
      { label: 'Structure', value: 'Cast Iron / Thick SS Plate' },
      { label: 'Temp Control', value: 'Heavy Duty Rotary Switches' }
    ],
    applications: ['Commercial Catering', 'Sweet Shops (Halwai)', 'Bulk Food Manufacturing']
  },
  {
    id: 'fryer-heater',
    category: 'Industrial Heaters',
    name: 'Commercial Fryer Heater',
    description: 'Flat tubular heating elements designed specifically for commercial deep fat fryers.',
    longDescription: 'Commercial fryer heaters are engineered with an expanded flat surface area to lower the watt density, preventing cooking oil from degrading and extending oil life. Their specific bend configurations ensure easy cleaning of the fryer vat.',
    image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800',
    features: ['Flat Surface Design', 'Extends Oil Life', 'Easy Vat Cleaning'],
    specifications: [
      { label: 'Sheath Material', value: 'SS 304 / SS 316' },
      { label: 'Element Shape', value: 'Flat Oval / Round Tubular' },
      { label: 'Watt Density', value: 'Optimized for cooking oil (25-35 W/in²)' },
      { label: 'Mounting', value: 'Swivel Mount / Fixed Bulkhead' }
    ],
    applications: ['Fast Food Fryers', 'Restaurant Kitchens', 'Snack Manufacturing']
  },
  {
    id: 'deep-fryer-heater',
    category: 'Industrial Heaters',
    name: 'Industrial Deep Fryer',
    description: 'High-capacity, continuous heating systems for industrial snack food and namkeen frying lines.',
    longDescription: 'Designed for continuous, high-volume industrial frying lines (like potato chips, namkeen). These robust immersion heaters provide massive thermal output with precise PID control to maintain exact oil temperatures during heavy product loads.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    features: ['Continuous Operation', 'Precise PID Control', 'High Thermal Output'],
    specifications: [
      { label: 'Power Range', value: '15kW to 150kW' },
      { label: 'Sheath Material', value: 'Food Grade SS 304L' },
      { label: 'System Design', value: 'Lift-out bundles for easy cleaning' },
      { label: 'Safety', value: 'High-limit temperature cutoffs' }
    ],
    applications: ['Industrial Snack Lines', 'Continuous Fryers', 'Namkeen Manufacturing']
  },
  {
    id: 'pizza-machine-heater',
    category: 'Industrial Heaters',
    name: 'Pizza Oven Element',
    description: 'High-temperature tubular elements optimized for commercial deck and conveyor pizza ovens.',
    longDescription: 'Pizza oven elements are designed to provide intense, uniform radiant heat necessary for the perfect pizza crust. They are engineered to operate at very high ambient temperatures inside stone deck ovens or continuous conveyor tunnels.',
    image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&q=80&w=800',
    features: ['High Radiant Heat', 'Uniform Baking', 'Withstands High Ambient Temp'],
    specifications: [
      { label: 'Sheath Material', value: 'Incoloy 800 / SS 304' },
      { label: 'Operating Temp', value: 'Up to 500°C (Oven Ambient)' },
      { label: 'Configuration', value: 'M-Shape / Custom grids' },
      { label: 'Terminals', value: 'High-temp ceramic blocks' }
    ],
    applications: ['Commercial Deck Ovens', 'Conveyor Pizza Ovens', 'Bakery Equipment']
  }
];

export const COMPANY_DETAILS = {
  name: 'Bharat Trading Corporation',
  tagline: 'Precision Heat. Infinite Applications.',
  established: '1995',
  address: 'Greater Noida, Uttar Pradesh, India',
  email: 'info@btcelements.co.in',
  phone: '+91-9990065105',
  about: 'Bharat Trading Corporation is a leading manufacturer and supplier of industrial heating elements. Trusted by plastics, pharma, food processing & textile industries across PAN India.',
  person: 'Lakhan Sharma',
  serviceArea: 'PAN India'
};

export const INDUSTRIES = [
  {
    id: 'plastics',
    icon: '🏭',
    name: 'Plastics & Rubber',
    detail: 'Injection moulding machines, extruders, blow moulding, and rubber vulcanizing presses require band heaters, cartridge heaters and tubular elements for precise barrel and platen temperature control.',
    applications: [
      { icon: '⚗️', label: 'Injection Moulding Barrel Heating' },
      { icon: '🔧', label: 'Extrusion Machine Nozzle & Die Heating' },
      { icon: '🏗️', label: 'Hot Press & Rubber Vulcanizer' },
      { icon: '🌡️', label: 'Temperature Control Platens' },
      { icon: '⚡', label: 'Blow Moulding Parison Heating' }
    ]
  },
  {
    id: 'food',
    icon: '🍔',
    name: 'Food Processing',
    detail: 'Ovens, fryers, boilers, pasteurizers, and dryers all rely on tubular immersion heaters and coil elements. Food-grade stainless steel sheaths ensure compliance with hygiene standards.',
    applications: [
      { icon: '🍳', label: 'Industrial Ovens & Tunnel Fryers' },
      { icon: '💧', label: 'Immersion Heaters for Boilers & Tanks' },
      { icon: '🌾', label: 'Grain & Spice Dryers' },
      { icon: '🥛', label: 'Pasteurization Equipment' },
      { icon: '📦', label: 'Heat Sealing & Packaging Machines' }
    ]
  },
  {
    id: 'pharma',
    icon: '💊',
    name: 'Pharmaceutical',
    detail: 'Tablet presses, sterilization autoclaves, reactor vessels, tray dryers, and coating pans use cartridge heaters and tubular elements with precise temperature control and sterile construction.',
    applications: [
      { icon: '💉', label: 'Autoclave & Sterilization Equipment' },
      { icon: '💊', label: 'Tablet Press & Coating Pan Heating' },
      { icon: '🧪', label: 'Reactor Vessel & Jacketed Vessels' },
      { icon: '🌬️', label: 'Tray Dryer & Fluid Bed Dryer' },
      { icon: '🔬', label: 'Laboratory Oven Heating' }
    ]
  },
  {
    id: 'textile',
    icon: '👕',
    name: 'Textile & Garments',
    detail: 'Dyeing machines, steam press irons, heat-setting stenter frames, and synthetic yarn draw-texturizing machines require coil/wire elements and tubular heaters for uniform, consistent heat.',
    applications: [
      { icon: '🎨', label: 'Dyeing Machine Liquor Heating' },
      { icon: '👔', label: 'Steam Press & Garment Finishing' },
      { icon: '🏭', label: 'Stenter Frame Heat-Setting' },
      { icon: '🧵', label: 'Yarn Draw-Texturizing Machines' },
      { icon: '♻️', label: 'Synthetic Fibre Processing' }
    ]
  }
];

export const WHY_CHOOSE_US = [
  { num: '01', icon: '🎯', title: 'Custom Engineering', desc: 'Every heating element is built to your exact specifications — diameter, length, wattage, sheath material, bend geometry, and termination style. We manufacture what you need, not what\'s in stock.' },
  { num: '02', icon: '⚡', title: 'Fast Turnaround', desc: 'Quick production cycles and local manufacturing base means faster delivery. Minimize downtime on your production line with our prompt supply and replacement service.' },
  { num: '03', icon: '🔬', title: 'Technical Expertise', desc: 'Our team provides application consulting — recommending the right heater type, watt density, sheath alloy, and mounting method for your specific process and temperature requirements.' },
  { num: '04', icon: '🛡️', title: 'Quality Materials', desc: 'We use high-grade NiCr resistance wire, 96% pure MgO insulation, and premium SS304/SS316/Incoloy sheaths. Every element is tested before dispatch for dielectric strength and wattage accuracy.' },
  { num: '05', icon: '🌐', title: 'PAN India Coverage', desc: 'Serving industries across all states of India. Our network covers major pharma hubs, textile clusters, and all major industrial zones nationwide.' },
  { num: '06', icon: '💬', title: 'Dedicated Support', desc: 'From initial specification to post-installation troubleshooting, Lakhan Sharma and the Bharat Trading Corporation team provide personalized, hands-on support at every step.' }
];

export const PROCESS_STEPS = [
  { num: 'Step 01', icon: '📋', title: 'Enquiry', desc: 'Share your application details, dimensions, temperature & voltage requirements.' },
  { num: 'Step 02', icon: '🔍', title: 'Consultation', desc: 'Our engineers analyze your requirements and recommend the ideal heater type and specs.' },
  { num: 'Step 03', icon: '✏️', title: 'Quotation', desc: 'Receive a detailed quote with product specs, pricing, and lead time within 24 hours.' },
  { num: 'Step 04', icon: '🏭', title: 'Manufacturing', desc: 'Your heating elements are custom-manufactured and tested for quality and accuracy.' },
  { num: 'Step 05', icon: '🚚', title: 'Delivery', desc: 'Fast dispatch across PAN India with proper packaging and documentation.' }
];
