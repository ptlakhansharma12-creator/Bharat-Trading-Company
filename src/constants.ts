export const PRODUCT_CATEGORIES = [
  "All",
  "Tubular Heaters",
  "Cartridge Heaters",
  "Band Heaters",
  "Immersion Heaters",
  "Sensors & Controls"
];

export interface Product {
  id: string;
  category: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  galleryImages: string[];
  features: string[];
  specifications: { label: string; value: string }[];
  applications: string[];
}

export const PRODUCTS: Product[] = [
  {
    "id": "tubular-heaters",
    "category": "Tubular Heaters",
    "name": "Industrial Tubular Heating Elements",
    "description": "Heavy-duty tubular heating elements custom-formed to complex geometries for direct heating of liquids, gases, and metal molds.",
    "longDescription": "Our Industrial Tubular Heating Elements represent the core of process heating. Each element is manufactured with a nickel-chromium (NiCr 80/20) resistance wire precisely centered inside a metal sheath. The sheath is filled with high-purity, compacted Magnesium Oxide (MgO) powder, which acts as a superior electrical insulator and thermal conductor. Standard sheathing materials include Incoloy 800/840, SS 316L, SS 304, and Copper to withstand extreme temperatures and corrosive environments.",
    "image": "/images/tubular-heater.png",
    "galleryImages": [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800"
    ],
    "features": [
      "Unmatched Versatility",
      "Superior Heat Transfer",
      "Durable Construction",
      "Custom Engineered"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Stainless Steel (304, 316, 321), Incoloy® (800, 840), Titanium, Copper"
      },
      {
        "label": "Standard Diameters",
        "value": "6.5mm, 8.0mm, 11.0mm, 12.5mm, 16.0mm (custom sizes available)"
      },
      {
        "label": "Voltage",
        "value": "Up to 480V AC, single or three-phase"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 750°C (1382°F) depending on sheath material"
      },
      {
        "label": "Wattage Tolerance",
        "value": "+5%, -10%"
      },
      {
        "label": "Insulation",
        "value": "High-Purity Magnesium Oxide (MgO)"
      },
      {
        "label": "Resistance Wire",
        "value": "Nickel-Chromium (NiCr) 80/20"
      },
      {
        "label": "Terminations",
        "value": "Threaded Studs, Lead Wires, Terminal Pins"
      }
    ],
    "applications": [
      "Plastics & Rubber",
      "Food Processing",
      "Chemical Tanks",
      "HVAC Systems",
      "Medical Equipment",
      "Packaging Machinery",
      "Scientific Instruments",
      "Ovens & Dryers",
      "Boilers & Water Heating",
      "Oil & Gas"
    ]
  },
  {
    "id": "hd-heater",
    "category": "Cartridge Heaters",
    "name": "Heavy-Duty High-Watt Density Cartridges",
    "description": "Extreme-performance swaged cartridge elements engineered to withstand high temperatures and vibration.",
    "longDescription": "Heavy-Duty High-Watt Density Cartridges are engineered to deliver intense localized heat under continuous cycling. Featuring stainless steel sheaths, compacted MgO cores, and swaged lead connections, they resist mechanical shock and thermal expansion. Available with built-in Type J/K thermocouples for closed-loop diagnostic feedback.",
    "image": "/images/cartridge-heater.png",
    "galleryImages": [
      "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
    ],
    "features": [
      "High Watt Density",
      "Precision Control",
      "Long Lifespan",
      "Compact Design"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Stainless Steel, Incoloy®"
      },
      {
        "label": "Watt Density",
        "value": "Up to 100 W/in² (15.5 W/cm²)"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 800°C (1472°F)"
      },
      {
        "label": "Voltage",
        "value": "120V, 240V, 480V AC"
      },
      {
        "label": "Insulation",
        "value": "Compacted MgO"
      },
      {
        "label": "Terminations",
        "value": "Swaged-in leads, crimped leads, post terminals"
      }
    ],
    "applications": [
      "Plastic Injection Molding",
      "Packaging Equipment",
      "Hot Runner Molds",
      "Medical Devices",
      "Aerospace Components"
    ]
  },
  {
    "id": "space-panel-heater",
    "category": "Tubular Heaters",
    "name": "Enclosure Space Panel Heaters",
    "description": "Slim flat-panel heaters designed to prevent condensation and freezing in electrical enclosures.",
    "longDescription": "Enclosure Space Panel Heaters are designed specifically to safeguard sensitive electrical switchgear and control cabinets from condensation, humidity, and frost. Featuring a highly durable rust-resistant steel or stainless steel casing with a flat profile, these heaters emit gentle, uniform radiant heat that keeps the cabinet interior above dewpoint temperature, preventing costly component short-circuits.",
    "image": "/images/tubular-heater.png",
    "galleryImages": [
      "/images/tubular-heater.png"
    ],
    "features": [
      "Slim Profile",
      "Radiant Heating",
      "Moisture Protection",
      "Energy Efficient"
    ],
    "specifications": [
      {
        "label": "Material",
        "value": "Aluminized Steel, Stainless Steel"
      },
      {
        "label": "Wattage Range",
        "value": "50W to 500W"
      },
      {
        "label": "Voltage",
        "value": "110V / 230V AC"
      },
      {
        "label": "Mounting",
        "value": "Surface mount, DIN rail compatible"
      },
      {
        "label": "Operating Temperature",
        "value": "Up to 200°C surface temperature"
      }
    ],
    "applications": [
      "Control Panels",
      "Switchgear Enclosures",
      "Telecommunication Cabinets",
      "ATM Machines",
      "Outdoor Kiosks"
    ]
  },
  {
    "id": "mica-band-heater",
    "category": "Band Heaters",
    "name": "Mica-Insulated Industrial Band Heaters",
    "description": "Cost-effective, robust band heaters utilizing premium Muscovite or Phlogopite mica for cylindrical heating applications.",
    "longDescription": "Mica Band Heaters are the industry standard for heating cylindrical surfaces, such as injection molding barrels and extruder nozzles. The heater utilizes a precisely wound resistance ribbon around a high-grade mica plate, protected by an outer rust-resistant steel or stainless steel sheath. These band heaters provide rapid heat transfer, excellent thermal response, and are highly customizable with specialized cutouts and clamping mechanisms.",
    "image": "/images/band-heater.png",
    "galleryImages": [
      "/images/band-heater.png"
    ],
    "features": [
      "Economical Heating",
      "Excellent Heat Transfer",
      "Versatile Clamping",
      "Custom Cutouts"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Rust-resistant Steel, Stainless Steel"
      },
      {
        "label": "Insulation",
        "value": "High-grade Muscovite / Phlogopite Mica"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 450°C (840°F)"
      },
      {
        "label": "Watt Density",
        "value": "Up to 45 W/in² (7 W/cm²)"
      },
      {
        "label": "Voltage",
        "value": "Up to 480V"
      }
    ],
    "applications": [
      "Plastic Extruders",
      "Injection Molding Machines",
      "Blow Molding",
      "Blown Film Dies",
      "Cylindrical Pipes"
    ]
  },
  {
    "id": "ceramic-band-heater",
    "category": "Band Heaters",
    "name": "High-Temperature Ceramic Band Heaters",
    "description": "Energy-efficient ceramic band heaters containing interlocking ceramic tiles and fiber insulation for up to 650°C operation.",
    "longDescription": "Ceramic Band Heaters are engineered to meet high-temperature processing requirements while conserving energy. The elements consist of helically wound NiCr coils threaded through interlocking steatite ceramic blocks. A layer of high-efficiency ceramic fiber insulation is placed between the ceramic blocks and the perforated stainless steel sheath, reducing radiant heat loss by up to 20% to the ambient factory air and increasing heater lifespan.",
    "image": "/images/band-heater.png",
    "galleryImages": [
      "/images/band-heater.png"
    ],
    "features": [
      "High Temperature Operation",
      "Energy Conservation",
      "Flexible Design",
      "Radiant Heat Transfer"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Insulation",
        "value": "Ceramic Steatite Blocks & Ceramic Fiber"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 800°C (1472°F)"
      },
      {
        "label": "Watt Density",
        "value": "Up to 45 W/in² (7 W/cm²)"
      },
      {
        "label": "Thickness",
        "value": "Approximately 12mm (1/2 inch)"
      }
    ],
    "applications": [
      "Plastic Extrusion",
      "Injection Molding",
      "Pipe Heating",
      "Chemical Reactors",
      "High-Temp Cylinders"
    ]
  },
  {
    "id": "immersion-heaters",
    "category": "Immersion Heaters",
    "name": "ANSI Flanged Heavy-Duty Immersion Elements",
    "description": "Heavy-duty immersion elements designed for direct fluid contact heating of water, oils, and chemical solutions.",
    "longDescription": "Our Industrial Immersion Heaters provide highly efficient, direct thermal energy transfer to process liquids. They are constructed using multiple U-shaped tubular elements brazed or TIG welded into standard ANSI flanges or threaded NPT screw plugs. They are built for extreme durability in heavy-duty commercial applications, featuring chemical-resistant sheaths, robust moisture-proof junction boxes, and built-in thermowells for protective temperature control.",
    "image": "/images/immersion-heater.png",
    "galleryImages": [
      "/images/immersion-heater.png"
    ],
    "features": [
      "Direct Heating",
      "Corrosion Resistant",
      "Integrated Controls",
      "Easy Maintenance"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Copper, Stainless Steel, Incoloy, Titanium"
      },
      {
        "label": "Mounting",
        "value": "Threaded Plug, Flange, Over-the-side"
      },
      {
        "label": "Voltage",
        "value": "120V to 600V, Single or 3-Phase"
      },
      {
        "label": "Wattage",
        "value": "From 1kW to 100kW+"
      },
      {
        "label": "Enclosure",
        "value": "NEMA 1, NEMA 4 (Moisture), NEMA 7 (Explosion Proof)"
      }
    ],
    "applications": [
      "Water Heating",
      "Oil Heating",
      "Chemical Baths",
      "Parts Washers",
      "Brewing Equipment"
    ]
  },
  {
    "id": "cartridge-heaters",
    "category": "Cartridge Heaters",
    "name": "Swaged High-Density Cartridge Heaters",
    "description": "Precision-engineered swaged cartridge heaters designed for maximum heat transfer in tight machined holes.",
    "longDescription": "High-Density Swaged Cartridge Heaters are designed for applications requiring concentrated thermal energy in compact metal parts. The resistance wire is wound onto a high-quality ceramic core, insulated with premium MgO, and swaged (reduced in diameter) to maximize thermal conductivity. This compression ensures minimal air gaps and permits high watt densities and long service lifetimes under severe thermal shocks.",
    "image": "/images/cartridge-heater.png",
    "galleryImages": [
      "/images/cartridge-heater.png"
    ],
    "features": [
      "High Density Heating",
      "Precision Fit",
      "Internal Thermocouple",
      "Durable"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Stainless Steel 304/316, Incoloy 800"
      },
      {
        "label": "Diameters",
        "value": "1/8\" to 1\" (Metric sizes available)"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 800°C (1472°F)"
      },
      {
        "label": "Watt Density",
        "value": "Up to 300 W/in² (depending on fit and temp)"
      },
      {
        "label": "Lead Wires",
        "value": "Fiberglass, Teflon, Silicone Rubber"
      }
    ],
    "applications": [
      "Hot Runner Molds",
      "Packaging Jaws",
      "Hot Stamping",
      "Medical Equipment",
      "Semiconductor Manufacturing"
    ]
  },
  {
    "id": "strip-heaters",
    "category": "Tubular Heaters",
    "name": "Industrial Mica & Ceramic Strip Heaters",
    "description": "Versatile surface heating elements designed for clamp-on installation on flat plates, tanks, and dies.",
    "longDescription": "Mica and Ceramic Strip Heaters provide direct contact heating on flat metallic surfaces. Constructed with high-grade resistance ribbons wound on mica sheets or threaded through ceramic blocks, and encased in corrosion-resistant steel, these elements are rugged, thin, and ideal for plate clamping, warming cabinets, food tables, and packaging applications.",
    "image": "/images/tubular-heater.png",
    "galleryImages": [
      "/images/tubular-heater.png"
    ],
    "features": [
      "Versatile Surface Heating",
      "Finned Options",
      "Rugged Construction",
      "Customizable"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Rust-resisting Iron, Stainless Steel"
      },
      {
        "label": "Insulation",
        "value": "Mica or Ceramic"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 650°C (1200°F)"
      },
      {
        "label": "Widths",
        "value": "1\", 1.5\", 2\" standard"
      },
      {
        "label": "Terminations",
        "value": "Offset terminals, parallel terminals, lead wires"
      }
    ],
    "applications": [
      "Ovens and Dryers",
      "Dies and Molds",
      "Tank Heating",
      "Food Warming Cabinets",
      "Air Heating"
    ]
  },
  {
    "id": "porcelain-heaters",
    "category": "Tubular Heaters",
    "name": "Refractory Porcelain Heating Elements",
    "description": "High-temperature open-coil elements supported by interlocking steatite porcelain blocks for rapid radiant air heating.",
    "longDescription": "Porcelain heating elements feature helically wound heavy-gauge resistance wire (NiCr 80/20) supported by high-grade steatite porcelain insulators. The open-coil design permits direct, high-rate radiant heat transfer to surrounding air or process chambers. They are highly customizable and frequently used in furnace ducts, industrial kilns, ovens, and custom heat treating operations.",
    "image": "/images/tubular-heater.png",
    "galleryImages": [
      "/images/tubular-heater.png"
    ],
    "features": [
      "High Dielectric Strength",
      "Open Coil Design",
      "High Temperature",
      "Custom Configurations"
    ],
    "specifications": [
      {
        "label": "Insulator Material",
        "value": "High-grade Steatite Porcelain"
      },
      {
        "label": "Resistance Wire",
        "value": "NiCr 80/20 or FeCrAl"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 1000°C (1832°F) for the wire"
      },
      {
        "label": "Mounting",
        "value": "Custom brackets and frames"
      }
    ],
    "applications": [
      "Industrial Ovens",
      "Furnaces",
      "Duct Heaters",
      "Kilns",
      "Heat Treating"
    ]
  },
  {
    "id": "bobbin-heaters",
    "category": "Immersion Heaters",
    "name": "Ceramic Bobbin Heaters for Pocket Tubes",
    "description": "Indirect ceramic heaters designed to sit inside metallic pocket tubes for tank and boiler heating.",
    "longDescription": "Ceramic Bobbin Heaters provide indirect heating of process fluids. Interlocking refractory ceramic bobbin blocks support open heating coils and are inserted into a dry metal pocket tube welded to the tank wall. This allows elements to be replaced or serviced without draining the process liquid, making them ideal for heavy storage tanks.",
    "image": "/images/immersion-heater.png",
    "galleryImages": [
      "/images/immersion-heater.png"
    ],
    "features": [
      "Indirect Heating",
      "Easy Replacement",
      "Large Surface Area",
      "Durable"
    ],
    "specifications": [
      {
        "label": "Core Material",
        "value": "Refractory Ceramic Bobbins"
      },
      {
        "label": "Resistance Wire",
        "value": "NiCr 80/20"
      },
      {
        "label": "Protective Tube",
        "value": "Stainless Steel, Titanium, Glass, Quartz"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 600°C (1112°F)"
      }
    ],
    "applications": [
      "Chemical Baths",
      "Electroplating",
      "Water Heating",
      "Oil Heating",
      "Corrosive Liquids"
    ]
  },
  {
    "id": "alkaline-heaters",
    "category": "Immersion Heaters",
    "name": "Alkaline & Acid Chemical Immersion Rods",
    "description": "Direct immersion rod heaters with low watt-densities for heating alkaline cleaners and plating solutions.",
    "longDescription": "Alkaline Immersion Heaters are designed specifically to heat aggressive chemicals and cleaning tanks. Using thick-walled sheaths made of SS 316L, mild steel, or titanium, and operated at low surface watt densities, they prevent chemical breakdown, scaling, and corrosion. Perfect for electroplating, pickling, and degreasing tanks.",
    "image": "/images/immersion-heater.png",
    "galleryImages": [
      "/images/immersion-heater.png"
    ],
    "features": [
      "Corrosion Resistance",
      "Direct Immersion",
      "Robust Construction",
      "Customizable"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Stainless Steel 304/316, Mild Steel, Titanium"
      },
      {
        "label": "Watt Density",
        "value": "Low watt density to prevent chemical breakdown"
      },
      {
        "label": "Mounting",
        "value": "Over-the-side, Flanged, Threaded"
      }
    ],
    "applications": [
      "Alkaline Cleaning Tanks",
      "Degreasing Solutions",
      "Plating Baths",
      "Chemical Processing"
    ]
  },
  {
    "id": "finned-heaters",
    "category": "Tubular Heaters",
    "name": "Industrial Finned Air Heaters",
    "description": "Heavy-duty finned air heaters featuring spiral continuous steel fins for high forced-convection heat transfer.",
    "longDescription": "Industrial Finned Air Heaters are tubular elements augmented with mechanical continuous spiral fins. The addition of these metal fins increases the effective surface area by 3 to 4 times, facilitating extremely rapid thermal dissipation to moving air. Built with rust-resistant zinc-plated mild steel or stainless steel sheaths, these heaters are robust, efficient, and ideally suited for heating air ducts, industrial drying tunnels, and load banks.",
    "image": "/images/tubular-heater.png",
    "galleryImages": [
      "/images/tubular-heater.png"
    ],
    "features": [
      "Increased Surface Area",
      "Efficient Convection",
      "Durable",
      "Versatile"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Stainless Steel, Incoloy, Steel"
      },
      {
        "label": "Fin Material",
        "value": "Stainless Steel, Steel"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 650°C (1200°F)"
      },
      {
        "label": "Fin Density",
        "value": "Typically 4 to 5 fins per inch"
      }
    ],
    "applications": [
      "Duct Heaters",
      "Load Banks",
      "Ovens",
      "Shrink Tunnels",
      "Space Heaters"
    ]
  },
  {
    "id": "titanium-chemical-heater",
    "category": "Immersion Heaters",
    "name": "Pure Titanium Corrosive Chemical Heaters",
    "description": "Extreme corrosion-resistant heaters with pure titanium sheaths for aggressive acids and plating baths.",
    "longDescription": "Titanium Chemical Heaters represent the highest standard of chemical compatibility. The pure titanium sheath resists pitting, oxidation, and severe chemical attack from sulfuric, nitric, and hydrochloric acid baths. They feature grounded internal designs and heavy moisture-proof connection boxes for safe plant operations.",
    "image": "/images/immersion-heater.png",
    "galleryImages": [
      "/images/immersion-heater.png"
    ],
    "features": [
      "Extreme Corrosion Resistance",
      "Direct Heating",
      "Long Life",
      "Safe Operation"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Pure Titanium"
      },
      {
        "label": "Watt Density",
        "value": "Typically 10-20 W/in² for chemical applications"
      },
      {
        "label": "Mounting",
        "value": "Over-the-side, L-shaped, Bottom mount"
      }
    ],
    "applications": [
      "Acid Baths",
      "Electroplating",
      "Anodizing",
      "Chemical Processing",
      "Seawater Heating"
    ]
  },
  {
    "id": "thermocouples",
    "category": "Sensors & Controls",
    "name": "MI Process Thermocouples & Pt100 RTDs",
    "description": "Heavy-duty process thermocouples and Pt100/Pt1000 RTD probes built for extreme accuracy and stability.",
    "longDescription": "Accurate thermal monitoring is critical to maintaining process consistency and preventing element damage. We supply a complete range of industrial-grade mineral-insulated (MI) thermocouples (Type J, K, T, R, S) and Pt100/Pt1000 RTD sensors. Our sensors are manufactured with high-precision components, stainless steel sheathing, and heavy-duty terminal blocks to ensure stable readings in vibrating, high-pressure, or highly corrosive industrial zones.",
    "image": "/images/thermocouple.png",
    "galleryImages": [
      "/images/thermocouple.png"
    ],
    "features": [
      "Accurate Measurement",
      "Wide Temperature Range",
      "Fast Response",
      "Durable"
    ],
    "specifications": [
      {
        "label": "Types",
        "value": "J, K, T, E, N, R, S, B"
      },
      {
        "label": "Sheath Material",
        "value": "Stainless Steel, Inconel, Ceramic"
      },
      {
        "label": "Junction",
        "value": "Grounded, Ungrounded, Exposed"
      },
      {
        "label": "Temperature Range",
        "value": "-200°C to +1700°C (depending on type)"
      }
    ],
    "applications": [
      "Furnaces",
      "Ovens",
      "Plastic Injection Molding",
      "Food Processing",
      "HVAC"
    ]
  },
  {
    "id": "duct-heating-system",
    "category": "Tubular Heaters",
    "name": "Forced-Convection Air Duct Heater Banks",
    "description": "Custom-designed heavy-duty duct heater grids for commercial HVAC systems and industrial drying ovens.",
    "longDescription": "Our Duct Heating Systems are engineered to fit specific duct dimensions and airflow rates. They utilize arrays of finned tubular heaters or open-coil porcelain assemblies mounted on a heavy galvanized steel frame. Equipped with primary and secondary thermal cutouts for safety, they provide high-capacity, uniform heating in process dryer tunnels, HVAC lines, and environmental chambers.",
    "image": "/images/tubular-heater.png",
    "galleryImages": [
      "/images/tubular-heater.png"
    ],
    "features": [
      "Custom Designed",
      "Uniform Heating",
      "Integrated Controls",
      "High Capacity"
    ],
    "specifications": [
      {
        "label": "Element Type",
        "value": "Finned Tubular, Open Coil"
      },
      {
        "label": "Frame Material",
        "value": "Galvanized Steel, Stainless Steel"
      },
      {
        "label": "Voltage",
        "value": "Up to 600V, 3-Phase"
      },
      {
        "label": "Safety Features",
        "value": "Primary and secondary thermal cutouts"
      }
    ],
    "applications": [
      "HVAC Systems",
      "Process Air Heating",
      "Make-up Air",
      "Drying Ovens",
      "Environmental Chambers"
    ]
  },
  {
    "id": "infrared-heater",
    "category": "Tubular Heaters",
    "name": "Industrial Radiant Quartz Infrared Emitters",
    "description": "Non-contact, energy-efficient radiant infrared heaters providing quick thermal response for curing and drying processes.",
    "longDescription": "Industrial Infrared Heaters emit electromagnetic radiant energy to heat targets directly without heating the intervening air. Available with quartz tube, ceramic, or halogen emitters, they provide instant heat-up and cool-down times. Designed with gold or polished aluminum reflectors, they are highly efficient for thermoforming, paint curing, and web drying.",
    "image": "/images/tubular-heater.png",
    "galleryImages": [
      "/images/tubular-heater.png"
    ],
    "features": [
      "Non-Contact Heating",
      "Rapid Response",
      "Energy Efficient",
      "Clean Heating"
    ],
    "specifications": [
      {
        "label": "Emitter Type",
        "value": "Quartz Tube, Ceramic, Halogen"
      },
      {
        "label": "Wavelength",
        "value": "Short, Medium, or Long Wave"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 2200°C (source temperature)"
      },
      {
        "label": "Reflector",
        "value": "Polished Aluminum or Gold"
      }
    ],
    "applications": [
      "Paint Curing",
      "Thermoforming",
      "Shrink Packaging",
      "Food Warming",
      "Space Heating"
    ]
  },
  {
    "id": "rtd-sensors",
    "category": "Sensors & Controls",
    "name": "Class-A Pt100/Pt1000 Temperature Sensors",
    "description": "High-precision platinum RTD sensors providing superior measurement stability and linearity.",
    "longDescription": "Platinum Resistance Temperature Detectors (RTDs) are used where high precision and repeatability are essential. Following DIN EN 60751 standards, they provide a highly linear resistance-to-temperature curve. Available in 2, 3, or 4-wire configurations, they are built with SS 316 protective sheaths and fiberglass or Teflon insulations.",
    "image": "/images/thermocouple.png",
    "galleryImages": [
      "/images/thermocouple.png"
    ],
    "features": [
      "High Precision",
      "Linear Output",
      "Repeatability",
      "Standardized"
    ],
    "specifications": [
      {
        "label": "Element Type",
        "value": "Pt100, Pt1000 (Platinum)"
      },
      {
        "label": "Accuracy Class",
        "value": "Class A, Class B, 1/3 DIN"
      },
      {
        "label": "Temperature Range",
        "value": "-200°C to +600°C"
      },
      {
        "label": "Wiring",
        "value": "2-wire, 3-wire, or 4-wire configurations"
      }
    ],
    "applications": [
      "Pharmaceuticals",
      "Food & Beverage",
      "Laboratories",
      "HVAC",
      "Precision Process Control"
    ]
  },
  {
    "id": "temperature-controllers",
    "category": "Sensors & Controls",
    "name": "Digital PID Temperature Controller Units",
    "description": "Advanced microprocessor-based PID controllers featuring auto-tuning and dual LED displays.",
    "longDescription": "Digital PID Controllers provide precise control over electric heating elements. They run smart auto-tuning algorithms that calculate the ideal proportional, integral, and derivative parameters for any thermal load. Supporting multiple sensor inputs (J, K, Pt100) and outputs (SSR, Relay, 4-20mA), they fit standard DIN cutout profiles.",
    "image": "/images/scr-controller.png",
    "galleryImages": [
      "/images/scr-controller.png"
    ],
    "features": [
      "Precise Control",
      "Auto-Tuning",
      "Dual Display",
      "Multiple Inputs"
    ],
    "specifications": [
      {
        "label": "Control Modes",
        "value": "PID, ON/OFF, Manual"
      },
      {
        "label": "Input Types",
        "value": "J, K, T, E, Pt100, 4-20mA, 0-10V"
      },
      {
        "label": "Output Types",
        "value": "Relay, SSR Drive, 4-20mA"
      },
      {
        "label": "Size",
        "value": "1/16 DIN, 1/8 DIN, 1/4 DIN"
      }
    ],
    "applications": [
      "Plastic Extrusion",
      "Packaging Machines",
      "Ovens & Furnaces",
      "Environmental Chambers",
      "Food Processing"
    ]
  },
  {
    "id": "hose-pipe-heater",
    "category": "Band Heaters",
    "name": "Flexible Silicone Rubber Hose Tapes",
    "description": "Flexible moisture-proof silicone heating tapes designed to wrap around piping systems and drums.",
    "longDescription": "Flexible Silicone Rubber Hose Tapes provide freeze protection and viscosity maintenance in industrial piping. The fiberglass-reinforced silicone rubber casing protects the internal resistance wire from water, oils, and chemical spills. Capable of continuous operation up to 200°C, they wrap easily around valves, conduits, and drums.",
    "image": "/images/band-heater.png",
    "galleryImages": [
      "/images/band-heater.png"
    ],
    "features": [
      "Flexible Heating",
      "Freeze Protection",
      "Viscosity Maintenance",
      "Moisture Resistant"
    ],
    "specifications": [
      {
        "label": "Material",
        "value": "Silicone Rubber, Fiberglass"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 200°C (392°F)"
      },
      {
        "label": "Watt Density",
        "value": "Typically 2.5 to 5 W/in²"
      },
      {
        "label": "Control",
        "value": "Built-in thermostat or external controller"
      }
    ],
    "applications": [
      "Chemical Transfer Lines",
      "Food Processing Pipes",
      "Water Lines",
      "Oil Hoses",
      "Adhesive Dispensing"
    ]
  },
  {
    "id": "geyser-heater",
    "category": "Immersion Heaters",
    "name": "Threaded Geyser & Boiler Water Elements",
    "description": "Standard threaded copper or stainless elements designed for domestic water geysers and boilers.",
    "longDescription": "Geyser Heating Elements are standard B2B replacements for hot water tanks and solar systems. Constructed from high-quality copper or SS 304 tubes brazed onto a threaded brass boss flange, they ensure rapid recovery. Equipped with an integrated thermowell pocket to hold automatic cutoff thermostats.",
    "image": "/images/immersion-heater.png",
    "galleryImages": [
      "/images/immersion-heater.png"
    ],
    "features": [
      "Rapid Water Heating",
      "Corrosion Resistant",
      "Standard Fittings",
      "Safe Operation"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Copper, Incoloy, Stainless Steel"
      },
      {
        "label": "Wattage",
        "value": "1kW to 4kW standard"
      },
      {
        "label": "Voltage",
        "value": "230V AC"
      },
      {
        "label": "Mounting",
        "value": "Threaded Boss, Flange"
      }
    ],
    "applications": [
      "Domestic Water Heaters",
      "Commercial Boilers",
      "Solar Water Heaters",
      "Industrial Washing"
    ]
  },
  {
    "id": "coil-heaters",
    "category": "Cartridge Heaters",
    "name": "Miniature Hot Runner Coil Heaters",
    "description": "Formable, narrow-profile heating coils with integrated thermocouples for plastic injection nozzles.",
    "longDescription": "Hot Runner Coil Heaters provide high-temperature heating in extremely confined spaces. Made from highly compacted magnesium oxide insulation and stainless steel tubing, they can be wound tightly around cylindrical nozzles or bent into complex grooves. Typically used in sprue bushings, hot metal forming, and medical diagnostics.",
    "image": "/images/cartridge-heater.png",
    "galleryImages": [
      "/images/cartridge-heater.png"
    ],
    "features": [
      "Miniature Design",
      "Formable",
      "High Temperature",
      "Integrated Sensor"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Stainless Steel, Nickel"
      },
      {
        "label": "Cross Section",
        "value": "Round, Square, Rectangular"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 750°C (1382°F)"
      },
      {
        "label": "Insulation",
        "value": "Highly compacted MgO"
      }
    ],
    "applications": [
      "Hot Runner Nozzles",
      "Sprue Bushings",
      "Packaging Jaws",
      "Hot Metal Forming",
      "Medical Devices"
    ]
  },
  {
    "id": "water-immersion-rod",
    "category": "Immersion Heaters",
    "name": "Heavy-Duty Portable Bucket Immersion Rods",
    "description": "Lightweight, portable bucket elements with insulated safety handles for fast water heating.",
    "longDescription": "Water Immersion Rods are designed for portable, direct bucket water heating. Manufactured with nickel-plated copper tubing and high-compacted MgO, they ensure rapid heat transfer. They are built with a molded plastic safety handle, a built-in metal hook for bucket rim attachment, and a water-level safety marking.",
    "image": "/images/immersion-heater.png",
    "galleryImages": [
      "/images/immersion-heater.png"
    ],
    "features": [
      "Portable Heating",
      "Quick Heating",
      "Safety Handle",
      "Water Level Indicator"
    ],
    "specifications": [
      {
        "label": "Sheath Material",
        "value": "Copper with Nickel Plating"
      },
      {
        "label": "Wattage",
        "value": "1000W, 1500W, 2000W"
      },
      {
        "label": "Voltage",
        "value": "230V AC"
      },
      {
        "label": "Safety",
        "value": "ISI Marked (or equivalent standard)"
      }
    ],
    "applications": [
      "Domestic Water Heating",
      "Bucket Heating",
      "Small Batch Heating",
      "Travel"
    ]
  },
  {
    "id": "casting-heaters",
    "category": "Band Heaters",
    "name": "Cast-in Aluminum & Bronze Platen Heaters",
    "description": "Heavy-duty cast-in metal elements providing highly uniform heat distribution and high structural strength.",
    "longDescription": "Cast-In Heating Elements embed tubular heaters inside solid aluminum, bronze, or iron castings. This metal encapsulation ensures near-perfect thermal distribution, high mechanical strength, and complete protection from polymer leaks. Available with integrated water-cooling or air-cooling tubes for exact cooling cycle control in plastic extrusion.",
    "image": "/images/band-heater.png",
    "galleryImages": [
      "/images/band-heater.png"
    ],
    "features": [
      "Uniform Heat Distribution",
      "High Mechanical Strength",
      "Contamination Protection",
      "Cooling Options"
    ],
    "specifications": [
      {
        "label": "Casting Material",
        "value": "Aluminum, Bronze, Iron"
      },
      {
        "label": "Maximum Temperature",
        "value": "Aluminum: 400°C, Bronze: 650°C"
      },
      {
        "label": "Machining",
        "value": "Precision machined to fit specific barrels or dies"
      },
      {
        "label": "Terminations",
        "value": "Terminal boxes, threaded studs, specialized plugs"
      }
    ],
    "applications": [
      "Plastic Extruders",
      "Injection Molding Barrels",
      "Packaging Equipment",
      "Food Processing",
      "Semiconductor Manufacturing"
    ]
  },
  {
    "id": "pressure-transmitters",
    "category": "Sensors & Controls",
    "name": "Industrial Stainless Steel Pressure Transmitters",
    "description": "Rugged stainless steel transmitters providing precise pressure monitoring for process lines.",
    "longDescription": "Pressure Transmitters utilize premium wetted SS 316L parts to monitor liquid or gas pressure in piping networks. Offering standard industrial outputs (4-20mA or 0-10V) and highly accurate measurements (±0.5% FS), they connect securely with standard NPT fittings to deliver signals directly to PLCs or controllers.",
    "image": "/images/scr-controller.png",
    "galleryImages": [
      "/images/scr-controller.png"
    ],
    "features": [
      "Accurate Monitoring",
      "Industrial Grade",
      "Standard Output",
      "Wide Range"
    ],
    "specifications": [
      {
        "label": "Output Signal",
        "value": "4-20mA (2-wire), 0-10V (3-wire)"
      },
      {
        "label": "Accuracy",
        "value": "±0.5% FS or better"
      },
      {
        "label": "Process Connection",
        "value": "1/4\" NPT, 1/2\" BSP, etc."
      },
      {
        "label": "Wetted Parts",
        "value": "Stainless Steel 316L"
      }
    ],
    "applications": [
      "Hydraulic Systems",
      "Pneumatic Systems",
      "HVAC",
      "Process Control",
      "Pump Monitoring"
    ]
  },
  {
    "id": "solid-state-relays",
    "category": "Sensors & Controls",
    "name": "Optically-Isolated Solid State Relays (SSR)",
    "description": "Optically isolated solid state relays with zero-cross switching for high-frequency heat control.",
    "longDescription": "Solid State Relays (SSRs) are electronic contactors with no moving mechanical parts, completely eliminating arc sparkings and contact wear. By utilizing zero-cross switching logic, they minimize electromagnetic interference (EMI) and power line harmonics. Rated up to 100A, they are perfect for high-speed PID heating loops.",
    "image": "/images/scr-controller.png",
    "galleryImages": [
      "/images/scr-controller.png"
    ],
    "features": [
      "No Moving Parts",
      "Zero-Cross Switching",
      "Fast Switching",
      "Silent Operation"
    ],
    "specifications": [
      {
        "label": "Control Voltage",
        "value": "3-32V DC or 90-280V AC"
      },
      {
        "label": "Load Voltage",
        "value": "24-480V AC"
      },
      {
        "label": "Load Current",
        "value": "10A to 100A+"
      },
      {
        "label": "Isolation",
        "value": "Optically isolated"
      }
    ],
    "applications": [
      "Heater Control",
      "Ovens & Furnaces",
      "Plastic Machinery",
      "Packaging Equipment",
      "Lighting Control"
    ]
  },
  {
    "id": "scr-power-controllers",
    "category": "Sensors & Controls",
    "name": "Thyristor SCR Phase-Angle Controllers",
    "description": "Precision thyristor power controllers for smooth, stepless voltage regulation of heavy electric heating loads.",
    "longDescription": "SCR (Silicon Controlled Rectifier) Thyristor Power Controllers are solid-state electronic modules used to regulate the electrical power supplied to industrial heating systems. By employing phase-angle or zero-cross burst firing algorithms, these units provide seamless, stepless control, eliminating the temperature fluctuations and contactor wear associated with standard ON/OFF relay switching. This precise control extends heater lifetime and ensures consistent quality.",
    "image": "/images/scr-controller.png",
    "galleryImages": [
      "/images/scr-controller.png"
    ],
    "features": [
      "Stepless Power Regulation",
      "Extends Heater Life",
      "High Accuracy",
      "Soft Start"
    ],
    "specifications": [
      {
        "label": "Control Input",
        "value": "4-20mA, 0-10V, Potentiometer"
      },
      {
        "label": "Firing Modes",
        "value": "Phase Angle, Zero-Cross (Burst Firing)"
      },
      {
        "label": "Load Current",
        "value": "25A to 500A+"
      },
      {
        "label": "Voltage",
        "value": "Single Phase or Three Phase"
      }
    ],
    "applications": [
      "High-Power Heaters",
      "Glass Melting",
      "Heat Treating Furnaces",
      "Semiconductor Manufacturing",
      "Infrared Heating"
    ]
  },
  {
    "id": "moti-spring-element",
    "category": "Cartridge Heaters",
    "name": "Stretched Open-Coil Spring Elements",
    "description": "Flexible open-wire spring coils built from high-grade NiCr 80/20 resistance wire for custom grooves.",
    "longDescription": "Open-Coil Spring Elements are flexible resistance wire coils designed to fit specific furnace channels or air ducts. Made from premium NiCr 80/20 or Kanthal wire, they offer rapid thermal response and can be custom stretched during installation. They are widely used in commercial convection dryers, kilns, and custom industrial ovens.",
    "image": "/images/cartridge-heater.png",
    "galleryImages": [
      "/images/cartridge-heater.png"
    ],
    "features": [
      "High Durability",
      "Excellent Heat Transfer",
      "Customizable",
      "High Temperature"
    ],
    "specifications": [
      {
        "label": "Wire Material",
        "value": "NiCr 80/20, Kanthal (FeCrAl)"
      },
      {
        "label": "Wire Diameter",
        "value": "Customizable based on wattage"
      },
      {
        "label": "Coil Diameter",
        "value": "Customizable"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 1100°C (depending on wire)"
      }
    ],
    "applications": [
      "Industrial Furnaces",
      "Kilns",
      "Air Heaters",
      "Custom Heating Elements",
      "Ovens"
    ]
  },
  {
    "id": "heating-mantle",
    "category": "Band Heaters",
    "name": "Woven Fiberglass Laboratory Heating Mantles",
    "description": "Woven glass-fabric heating mantles engineered to apply uniform thermal energy to curved glassware.",
    "longDescription": "Laboratory Heating Mantles feature a flexible, hand-woven fiberglass sleeve with embedded NiCr heating elements. This design ensures that curved flasks and round-bottom chemical glassware receive uniform heat distribution without hot spots, preventing glass thermal cracking. Perfect for chemical distillations and research labs.",
    "image": "/images/band-heater.png",
    "galleryImages": [
      "/images/band-heater.png"
    ],
    "features": [
      "Uniform Heating",
      "Safe Operation",
      "Precise Control",
      "Durable Housing"
    ],
    "specifications": [
      {
        "label": "Capacity",
        "value": "50ml to 20 Liters+"
      },
      {
        "label": "Maximum Temperature",
        "value": "Up to 450°C"
      },
      {
        "label": "Heating Element",
        "value": "Nichrome wire woven into fiberglass"
      },
      {
        "label": "Housing",
        "value": "Aluminum or Mild Steel with powder coating"
      }
    ],
    "applications": [
      "Laboratory Distillation",
      "Chemical Reactions",
      "Extraction Processes",
      "Boiling Liquids",
      "Research & Development"
    ]
  },
  {
    "id": "glass-infrared-heater",
    "category": "Tubular Heaters",
    "name": "Quartz Glass Medium-Wave Infrared Heaters",
    "description": "High-speed quartz glass emitters with tungsten or carbon filaments for clean, contact-free thermal curing.",
    "longDescription": "Quartz Glass Infrared Heaters utilize clear or translucent quartz tubes containing high-temperature tungsten or carbon filaments. They reach operating temperatures in seconds and transmit up to 90% of electrical energy as medium-wave infrared radiation. The quartz sleeve prevents contamination, making them perfect for food warming, packaging film shrinking, and industrial paper drying.",
    "image": "/images/tubular-heater.png",
    "galleryImages": [
      "/images/tubular-heater.png"
    ],
    "features": [
      "Rapid Heating",
      "High Efficiency",
      "Clean Operation",
      "Targeted Heating"
    ],
    "specifications": [
      {
        "label": "Tube Material",
        "value": "Clear or Translucent Quartz Glass"
      },
      {
        "label": "Wavelength",
        "value": "Short or Medium Wave"
      },
      {
        "label": "Filament",
        "value": "Tungsten or Carbon"
      },
      {
        "label": "Maximum Temperature",
        "value": "Filament temp up to 2200°C"
      }
    ],
    "applications": [
      "Paint Drying",
      "Plastic Thermoforming",
      "Paper Drying",
      "Food Warming",
      "Shrink Wrapping"
    ]
  },
  {
    "id": "ceramic-infrared-heater",
    "category": "Tubular Heaters",
    "name": "Glazed Ceramic Long-Wave Infrared Panels",
    "description": "Durable, moisture-resistant solid ceramic panel emitters delivering steady long-wave infrared heating.",
    "longDescription": "Ceramic Infrared Panels are constructed with specialized glazed ceramic bodies that protect the internal heating coil from chemical or moisture damage. They emit highly uniform, long-wave infrared radiation and are designed in industry-standard modular sizes. They are widely used in vacuum forming machines, saunas, powder coating ovens, and animal enclosures.",
    "image": "/images/tubular-heater.png",
    "galleryImages": [
      "/images/tubular-heater.png"
    ],
    "features": [
      "Long Operating Life",
      "Consistent Heating",
      "Energy Efficient",
      "Standard Sizes"
    ],
    "specifications": [
      {
        "label": "Material",
        "value": "Glazed Ceramic"
      },
      {
        "label": "Wavelength",
        "value": "Long Wave (2 to 10 microns)"
      },
      {
        "label": "Maximum Surface Temp",
        "value": "Up to 700°C"
      },
      {
        "label": "Wattage",
        "value": "150W to 1000W standard"
      }
    ],
    "applications": [
      "Thermoforming",
      "Vacuum Forming",
      "Curing Coatings",
      "Animal Enclosure Heating",
      "Saunas"
    ]
  }
];

export const COMPANY_DETAILS = {
  "name": "Bharat Trading Corporation",
  "tagline": "Precision Heat. Industrial Quality.",
  "established": "1995",
  "address": "Greater Noida Industrial Zone, Uttar Pradesh, India",
  "email": "sales@btcelements.co.in",
  "phone": "+91-9990065105",
  "about": "Bharat Trading Corporation is an MSME-registered premier industrial manufacturer specializing in electric heating elements, thermocouples, and controllers. Serving plastics, pharma, chemicals, and textiles across India since 1995.",
  "person": "Lakhan Sharma",
  "serviceArea": "PAN India"
};

export const INDUSTRIES = [
  {
    "id": "plastics",
    "icon": "🏭",
    "name": "Plastics & Polymers",
    "detail": "Plastic injection molding, polymer extruders, and blow molding dies require high-temp ceramic band heaters, custom thermocouple sensors, and swaged cartridge heaters for stable melt temperature control.",
    "applications": [
      {
        "icon": "⚗️",
        "label": "Injection Molding Barrel Heating"
      },
      {
        "icon": "🔧",
        "label": "Extrusion Dies & Adapter Zones"
      },
      {
        "icon": "🏗️",
        "label": "Platen Heating & Rubber Presses"
      },
      {
        "icon": "⚡",
        "label": "Hot Runner Manifold Assemblies"
      }
    ]
  },
  {
    "id": "chemical",
    "icon": "🧪",
    "name": "Chemical & Process",
    "detail": "Plating tanks, acid pickling, electroplating, and jacked vessels rely on corrosion-resistant titanium chemical heaters, flanged immersion elements, and SCR power control systems for aggressive fluids.",
    "applications": [
      {
        "icon": "🎨",
        "label": "Metal Plating & Pickling Baths"
      },
      {
        "icon": "💧",
        "label": "Jacketed Mixing Vessel Boilers"
      },
      {
        "icon": "🧪",
        "label": "Corrosive Acid Temperature Regulation"
      },
      {
        "icon": "🔬",
        "label": "High-Power Oil & Fuel Preheaters"
      }
    ]
  },
  {
    "id": "pharma",
    "icon": "💊",
    "name": "Pharmaceutical & Cleanroom",
    "detail": "Tablet presses, tray dryers, sterilization autoclaves, and sterile packaging require food-grade SS316L heaters, precise RTD Pt100 temperature sensors, and clean-air finned air arrays.",
    "applications": [
      {
        "icon": "💉",
        "label": "Autoclave Steam Boiler Elements"
      },
      {
        "icon": "💊",
        "label": "Tablet Punching Press Die Heating"
      },
      {
        "icon": "🌬️",
        "label": "Cleanroom HVAC Finned Duct Systems"
      },
      {
        "icon": "🔬",
        "label": "Laboratory Fluid Bed Dryers"
      }
    ]
  },
  {
    "id": "food",
    "icon": "🍕",
    "name": "Food Processing & Baking",
    "detail": "Commercial convection ovens, snack fryers, industrial sweet bhattis, and conveyor baking tunnels rely on flat-tubular fryer heaters, high-heat deck elements, and cooking coil assemblies.",
    "applications": [
      {
        "icon": "🍳",
        "label": "Conveyor Frying SNACK Production Lines"
      },
      {
        "icon": "🍕",
        "label": "Deck Baking Oven Heating Grids"
      },
      {
        "icon": "🌾",
        "label": "Commercial Sweet Bhatti Heaters"
      },
      {
        "icon": "📦",
        "label": "B2B Sealing & Wrapping Bars"
      }
    ]
  }
];

export const WHY_CHOOSE_US = [
  {
    "num": "01",
    "icon": "🎯",
    "title": "Custom B2B Engineering",
    "desc": "We build elements strictly to your technical drawing—specifying sheath diameter, sheath alloy, active length, voltage, wattage, and lead wire terminals. We deliver precisely what your machinery requires."
  },
  {
    "num": "02",
    "icon": "⚡",
    "title": "Diagnostic QC Validation",
    "desc": "Every product is subjected to strict testing protocols: high-voltage dielectric insulation testing up to 2.5 kV, cold resistance measurement, and leakage current evaluations."
  },
  {
    "num": "03",
    "icon": "🔬",
    "title": "Application Consulting",
    "desc": "Our engineering team assists in selecting optimal sheath loading (watt density limits) and material alloys (Incoloy, Titanium, SS316) to maximize element service life."
  },
  {
    "num": "04",
    "icon": "🛡️",
    "title": "Premium Raw Materials",
    "desc": "We exclusively source high-grade materials: NiCr 80/20 resistance heating coil wire, 96% pure dense compacted MgO insulation, and thick-wall seamless tube alloys."
  },
  {
    "num": "05",
    "icon": "🌐",
    "title": "PAN India Logistics",
    "desc": "Conveniently located in Greater Noida, we ship custom elements safely packed with full documentation to major industrial clusters throughout India."
  },
  {
    "num": "06",
    "icon": "💬",
    "title": "Direct Engineering Support",
    "desc": "From initial design consultation to operational troubleshooting, get direct personal support from Lakhan Sharma and our technical sales division."
  }
];

export const PROCESS_STEPS = [
  {
    "num": "Step 01",
    "icon": "📋",
    "title": "Dimensional Inquiry",
    "desc": "Submit details of your application along with dimensional sketches, power metrics, and sheath requirements."
  },
  {
    "num": "Step 02",
    "icon": "🔍",
    "title": "Thermal Evaluation",
    "desc": "Our engineers calculate the sheath watt loading, verify material compatibility, and approve design schematics."
  },
  {
    "num": "Step 03",
    "icon": "✏️",
    "title": "Technical Proposal",
    "desc": "Receive a structured B2B commercial quote detailing element parameters, unit pricing, and manufacturing timelines."
  },
  {
    "num": "Step 04",
    "icon": "🏭",
    "title": "Swaging & Production",
    "desc": "Elements are precision coiled, insulated, swaged/compacted, bent, terminals crimped, and electrically diagnostics tested."
  },
  {
    "num": "Step 05",
    "icon": "🚚",
    "title": "Secure Shipment",
    "desc": "The completed batch is packed in shock-resistant crates and dispatched with test certs and warranty cards."
  }
];
