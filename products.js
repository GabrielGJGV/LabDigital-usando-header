/**
 * ApexChem - Catálogo de Productos y Reactivos de Laboratorio
 * Base de datos estática para la tienda virtual.
 */

const PRODUCTS = [
  {
    id: "chem-001",
    name: "Ácido Clorhídrico 37%",
    formula: "HCl (aq)",
    cas: "7647-01-0",
    molecularWeight: 36.46,
    purity: "37% (Grado Analítico ACS)",
    category: "reactivos",
    price: 32.50,
    unit: "Botella de 1 Litro",
    stock: 24,
    hazards: ["corrosive", "toxic"],
    ghsIcons: ["corrosive", "toxic"],
    description: "Ácido mineral fuerte altamente corrosivo con amplias aplicaciones en análisis químico, acidificación y síntesis orgánica.",
    details: {
      density: "1.19 g/cm³",
      boilingPoint: "108.5 °C (para sol. 37%)",
      storage: "Almacenar en un armario para ácidos bien ventilado, lejos de bases y metales activos.",
      dangerPhrases: "H314: Provoca quemaduras graves en la piel y lesiones oculares graves. H335: Puede irritar las vías respiratorias. H290: Puede ser corrosivo para los metales.",
      cautionPhrases: "P260: No respirar el polvo/el humo/el gas/la niebla/los vapores/el aerosol. P280: Llevar guantes, prendas, gafas y máscara de protección. P305+P351+P338: EN CASO DE CONTACTO CON LOS OJOS: Enjuagar con agua cuidadosamente durante varios minutos."
    }
  },
  {
    id: "chem-002",
    name: "Acetona ACS",
    formula: "CH₃COCH₃",
    cas: "67-64-1",
    molecularWeight: 58.08,
    purity: "≥ 99.5% (Grado ACS)",
    category: "solventes",
    price: 24.90,
    unit: "Botella de 1 Litro",
    stock: 45,
    hazards: ["flammable", "irritant"],
    ghsIcons: ["flammable", "exclamation"],
    description: "Solvente orgánico polar aprótico de evaporación rápida. Ideal para limpieza de vidriería de precisión y como intermediario de síntesis.",
    details: {
      density: "0.791 g/cm³",
      boilingPoint: "56.05 °C",
      storage: "Almacenar en área designada para líquidos inflamables, protegido de chispas, calor y luz solar directa.",
      dangerPhrases: "H225: Líquido y vapores muy inflamables. H319: Provoca irritación ocular grave. H336: Puede provocar somnolencia o vértigo.",
      cautionPhrases: "P210: Mantener alejado del calor, de superficies calientes, de chispas, de llamas abiertas y de cualquier otra fuente de ignición. No fumar. P261: Evitar respirar el polvo/el humo/el gas/la niebla/los vapores/el aerosol. P305+P351+P338: EN CASO DE CONTACTO CON LOS OJOS: Enjuagar con agua cuidadosamente."
    }
  },
  {
    id: "chem-003",
    name: "Etanol Absoluto HPLC",
    formula: "CH₃CH₂OH",
    cas: "64-17-5",
    molecularWeight: 46.07,
    purity: "≥ 99.9% (Grado HPLC / Espectroscopía)",
    category: "solventes",
    price: 38.00,
    unit: "Botella de 1 Litro",
    stock: 60,
    hazards: ["flammable"],
    ghsIcons: ["flammable"],
    description: "Alcohol etílico libre de agua de pureza ultra alta. Diseñado específicamente para cromatografía líquida de alta resolución (HPLC) y análisis instrumental.",
    details: {
      density: "0.789 g/cm³",
      boilingPoint: "78.37 °C",
      storage: "Mantener herméticamente cerrado en un lugar fresco y seco, lejos de fuentes de ignición.",
      dangerPhrases: "H225: Líquido y vapores muy inflamables. H319: Provoca irritación ocular grave.",
      cautionPhrases: "P210: Mantener alejado de fuentes de calor. P233: Mantener el recipiente herméticamente cerrado. P305+P351+P338: EN CASO DE CONTACTO CON LOS OJOS: Enjuagar con agua abundantemente."
    }
  },
  {
    id: "chem-004",
    name: "Hidróxido de Sodio en Lentejas",
    formula: "NaOH",
    cas: "1310-73-2",
    molecularWeight: 40.00,
    purity: "≥ 98.0% (Grado ACS, Lentejas)",
    category: "reactivos",
    price: 18.50,
    unit: "Frasco de 1 Kilogramo",
    stock: 80,
    hazards: ["corrosive"],
    ghsIcons: ["corrosive"],
    description: "Sosa cáustica de alta pureza. Base fuerte clásica para ajuste de pH, titulación ácido-base y síntesis de compuestos químicos orgánicos e inorgánicos.",
    details: {
      density: "2.13 g/cm³",
      boilingPoint: "1390 °C",
      storage: "Higroscópico. Mantener herméticamente cerrado. Almacenar separado de ácidos fuertes y metales inflamables.",
      dangerPhrases: "H314: Provoca quemaduras graves en la piel y lesiones oculares graves. H290: Puede ser corrosivo para los metales.",
      cautionPhrases: "P260: No respirar el polvo. P280: Llevar guantes y protección ocular. P301+P330+P331: EN CASO DE INGESTIÓN: Enjuagar la boca. NO provocar el vómito. P303+P361+P353: EN CASO DE CONTACTO CON LA PIEL: Quitar inmediatamente toda la ropa contaminada. Enjuagar con agua."
    }
  },
  {
    id: "chem-005",
    name: "Nitrato de Plata Reactivo",
    formula: "AgNO₃",
    cas: "7761-88-8",
    molecularWeight: 169.87,
    purity: "≥ 99.8% (Grado Cristalino ACS)",
    category: "reactivos",
    price: 145.00,
    unit: "Frasco de 100 Gramos",
    stock: 15,
    hazards: ["oxidizing", "corrosive", "environmental"],
    ghsIcons: ["oxidizer", "corrosive", "environment"],
    description: "Sal de plata soluble de alta calidad. Reactivo analítico estándar de oro para la determinación de cloruros por argentometría y recubrimientos metálicos.",
    details: {
      density: "4.35 g/cm³",
      boilingPoint: "444 °C (se descompone)",
      storage: "Sensible a la luz. Almacenar en botellas de vidrio ámbar en un lugar oscuro, fresco y seco, separado de compuestos orgánicos combustibles.",
      dangerPhrases: "H272: Puede agravar un incendio; comburente. H314: Provoca quemaduras graves en la piel y lesiones oculares graves. H410: Muy tóxico para los organismos acuáticos, con efectos nocivos duraderos.",
      cautionPhrases: "P210: Mantener alejado de fuentes de calor. P273: Evitar su liberación al medio ambiente. P280: Llevar guantes/gafas protectoras. P305+P351+P338: EN CASO DE CONTACTO CON LOS OJOS: Enjuagar con agua."
    }
  },
  {
    id: "chem-006",
    name: "Sulfato de Cobre Pentahidratado",
    formula: "CuSO₄ · 5H₂O",
    cas: "7758-99-8",
    molecularWeight: 249.68,
    purity: "≥ 99.0% (Grado Analítico Fino)",
    category: "reactivos",
    price: 22.00,
    unit: "Frasco de 500 Gramos",
    stock: 42,
    hazards: ["toxic", "environmental"],
    ghsIcons: ["toxic", "environment"],
    description: "Cristales de color azul brillante. Utilizado habitualmente en laboratorios educativos, galvanoplastia, reactivo de Fehling y como fungicida agrícola de laboratorio.",
    details: {
      density: "2.28 g/cm³",
      boilingPoint: "Se deshidrata a >110 °C",
      storage: "Almacenar en envases bien cerrados en un lugar seco y ventilado.",
      dangerPhrases: "H302: Nocivo en caso de ingestión. H315: Provoca irritación cutánea. H319: Provoca irritación ocular grave. H410: Muy tóxico para los organismos acuáticos, con efectos nocivos duraderos.",
      cautionPhrases: "P273: Evitar su liberación al medio ambiente. P302+P352: EN CASO DE CONTACTO CON LA PIEL: Lavar con abundante agua. P305+P351+P338: EN CASO DE CONTACTO CON LOS OJOS: Enjuagar cuidadosamente con agua."
    }
  },
  {
    id: "chem-007",
    name: "Agua Desionizada Ultrapura",
    formula: "H₂O",
    cas: "7732-18-5",
    molecularWeight: 18.02,
    purity: "Grado Reactivo Tipo II (Conductividad < 1.0 µS/cm)",
    category: "solventes",
    price: 15.00,
    unit: "Bidón de 5 Litros",
    stock: 120,
    hazards: [],
    ghsIcons: [],
    description: "Agua purificada por desionización y filtración por membrana. Libre de iones interferentes para la preparación de soluciones y reactivos analíticos.",
    details: {
      density: "1.00 g/cm³",
      boilingPoint: "100 °C",
      storage: "Almacenar en recipientes plásticos de alta densidad (HDPE) limpios para evitar lixiviación de silicatos.",
      dangerPhrases: "Sustancia no clasificada como peligrosa según GHS.",
      cautionPhrases: "P102: Mantener fuera del alcance de los niños. P233: Mantener el recipiente herméticamente cerrado."
    }
  },
  {
    id: "eq-101",
    name: "Agitador Magnético con Calefacción digital",
    formula: "Equipo Eléctrico",
    cas: "N/A",
    molecularWeight: null,
    purity: "Placa Cerámica, Rango 100-1500 RPM / Temp hasta 280 °C",
    category: "equipamiento",
    price: 195.00,
    unit: "1 Unidad (Incluye sonda PT1000)",
    stock: 8,
    hazards: [],
    ghsIcons: [],
    description: "Equipo de laboratorio para mezcla homogénea y calentamiento simultáneo de soluciones líquidas. Placa superior cerámica de alta resistencia química.",
    details: {
      density: "N/A",
      boilingPoint: "N/A",
      storage: "Mantener en superficie seca y estable. Desconectar después de su uso.",
      dangerPhrases: "Riesgo de quemaduras por placa caliente durante y después del uso. Manejar con precaución.",
      cautionPhrases: "P202: No manipular la placa caliente sin guantes térmicos protectores si la luz de aviso está encendida. P314: En caso de mal funcionamiento eléctrico, desconectar la fuente de alimentación de inmediato."
    }
  },
  {
    id: "eq-102",
    name: "Matraz Erlenmeyer 250mL Borosilicato",
    formula: "Vidrio Borosilicato 3.3",
    cas: "N/A",
    molecularWeight: null,
    purity: "Clase A, Graduado",
    category: "vidriaria",
    price: 8.90,
    unit: "Caja de 2 Unidades",
    stock: 75,
    hazards: [],
    ghsIcons: [],
    description: "Matraz Erlenmeyer clásico de cuello estrecho y base ancha, fabricado con vidrio borosilicato 3.3 de alta resistencia al choque térmico y ataques químicos.",
    details: {
      density: "N/A",
      boilingPoint: "Punto de ablandamiento ~820 °C",
      storage: "Almacenar en estantes acolchados o cajas divisorias para prevenir golpes físicos y roturas.",
      dangerPhrases: "El vidrio roto puede causar cortes severos. No utilizar si presenta grietas, astilladuras o rayaduras profundas.",
      cautionPhrases: "P201: Manipular con cuidado. Inspeccionar siempre la vidriería antes de someterla a vacío o calentamiento. Desechar la vidriería dañada en contenedores rígidos adecuados."
    }
  },
  {
    id: "eq-103",
    name: "Probeta Graduada 100mL",
    formula: "Vidrio Borosilicato 3.3",
    cas: "N/A",
    molecularWeight: null,
    purity: "Clase A, Base Hexagonal",
    category: "vidriaria",
    price: 14.20,
    unit: "1 Unidad",
    stock: 50,
    hazards: [],
    ghsIcons: [],
    description: "Probeta graduada de precisión para la medición de volúmenes de líquidos. Con pico vertedor y base de apoyo hexagonal anti-vuelco.",
    details: {
      density: "N/A",
      boilingPoint: "N/A",
      storage: "Almacenar verticalmente en un lugar seguro. Evitar tensiones mecánicas laterales.",
      dangerPhrases: "Manipular con precaución para evitar roturas y lesiones.",
      cautionPhrases: "P280: Llevar protección ocular y guantes en caso de manipulación de vidriería bajo condiciones de ensayo."
    }
  }
];
