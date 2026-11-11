import { Family, Product, Subfamily } from './product.model';

// 1. FAMILIAS DE LA LÍNEA COMERCIAL
export const COMMERCIAL_FAMILIES: Family[] = [
  { 
    id: 'gondolas-exhibicion', 
    name: 'Góndolas de Exhibición', 
    icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/estanterias-metalicas.png' 
  },
  { 
    id: 'cajas-counters', 
    name: 'Cajas y Counters', 
    icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/estaciones-de-trabajo.png' 
  },
  { 
    id: 'lockers-servicios', 
    name: 'Lockers y Servicios', 
    icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/accesorios.png' 
  },
  { 
    id: 'equipamiento-tienda', 
    name: 'Equipamiento de Tienda', 
    icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-selectivo-liviano.png' 
  },
  { 
    id: 'vitrinas-exhibidores', 
    name: 'Vitrinas y Exhibidores', 
    icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-cantilever.png' 
  }
];

// 2. SUBFAMILIAS DE LA LÍNEA COMERCIAL (vinculadas por familyId a COMMERCIAL_FAMILIES)
export const COMMERCIAL_SUBFAMILIES: Subfamily[] = [
    // Pertenecientes a: Góndolas de Exhibición
    {
        id: 'sub-gondolas-centrales',
        familyId: 'gondolas-exhibicion',
        name: 'Góndolas Centrales y Bilaterales',
        desc: 'Sistemas versátiles de doble cara para optimizar los pasillos en locales comerciales.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria7.png'
    },
    {
        id: 'sub-gondolas-pared',
        familyId: 'gondolas-exhibicion',
        name: 'Góndolas Murales y Perimetrales',
        desc: 'Estructuras modulares de pared para maximizar la capacidad de carga vertical.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria3.png'
    },

    // Pertenecientes a: Cajas y Counters
    {
        id: 'sub-cajas-pago',
        familyId: 'cajas-counters',
        name: 'Checkouts y Cajas de Pago',
        desc: 'Módulos ergonómicos y funcionales diseñados para agilizar la atención y el cobro.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria6.png'
    },

    // Pertenecientes a: Lockers y Servicios
    {
        id: 'sub-lockers',
        familyId: 'lockers-servicios',
        name: 'Lockers y Custodia',
        desc: 'Soluciones duraderas para resguardo de pertenencias de clientes y personal.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria1.png'
    },

    // Pertenecientes a: Equipamiento de Tienda
    {
        id: 'sub-fruvers',
        familyId: 'equipamiento-tienda',
        name: 'Módulos Fruver y Expositores',
        desc: 'Muebles especializados con inclinación idónea para frutas, verduras y productos frescos.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria2.png'
    },

    // Pertenecientes a: Vitrinas y Exhibidores
    {
        id: 'sub-vitrinas-vidrio',
        familyId: 'vitrinas-exhibidores',
        name: 'Vitrinas de Cristal y Seguridad',
        desc: 'Exhibidores cerrados con iluminación para artículos de alta gama.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria4.png'
    }
];

// 3. PRODUCTOS DE LA LÍNEA COMERCIAL (vinculados por familyId y subfamilyId)
export const COMMERCIAL_PRODUCTS: Product[] = [
    {
        id: 'gondola-bilateral',
        familyId: 'gondolas-exhibicion',
        subfamilyId: 'sub-gondolas-centrales',
        name: 'Góndola Bilateral Central',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria7.png',
        desc: 'Exhibidor central de doble cara ideal para pasillos en supermercados y autoservicios.',
        viewer3d: {
            empty: '',
            full: ''
        },
        gallery2d: [],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria7.png'
        ],
        specs: [
            { label: 'Altura estándar', value: '1400, 1600, 1800, 2000 [mm]' },
            { label: 'Frente de bandeja', value: '900, 1000, 1200 [mm]' },
            { label: 'Capacidad por nivel', value: '70 - 120 [kg]' }
        ]
    },
    {
        id: 'gondola-tope',
        familyId: 'gondolas-exhibicion',
        subfamilyId: 'sub-gondolas-centrales',
        name: 'Góndola Cabecera (Tope)',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria8.png',
        desc: 'Diseñada para ubicarse en los extremos de pasillos captando atención inmediata del cliente.',
        viewer3d: {
            empty: '',
            full: ''
        },
        gallery2d: [],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria8.png'
        ],
        specs: [
            { label: 'Altura estándar', value: '1400, 1600, 1800 [mm]' },
            { label: 'Ancho de bandeja', value: '700, 900 [mm]' }
        ]
    },
    {
        id: 'gondola-de-pared',
        familyId: 'gondolas-exhibicion',
        subfamilyId: 'sub-gondolas-pared',
        name: 'Góndola Perimetral de Pared',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria3.png',
        desc: 'Estructura modular adherida al muro para aprovechar al máximo los límites del local.',
        viewer3d: {
            empty: '',
            full: ''
        },
        gallery2d: [],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria3.png'
        ],
        specs: [
            { label: 'Altura estándar', value: '1800, 2000, 2200, 2400 [mm]' },
            { label: 'Frente de bandeja', value: '900, 1000, 1200 [mm]' }
        ]
    },
    {
        id: 'cajas-de-pago',
        familyId: 'cajas-counters',
        subfamilyId: 'sub-cajas-pago',
        name: 'Checkout Estándar con Cubierta de Acero',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria6.png',
        desc: 'Módulo Check-out metálico con recubrimiento de acero inoxidable y espacio para terminal punto de venta.',
        viewer3d: {
            empty: '',
            full: ''
        },
        gallery2d: [],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria6.png'
        ],
        specs: [
            { label: 'Largo total', value: '1500, 1800, 2200 [mm]' },
            { label: 'Acabado', value: 'Pintura electrostática y Acero Inoxidable' }
        ]
    },
    {
        id: 'lockers-de-servicios',
        familyId: 'lockers-servicios',
        subfamilyId: 'sub-lockers',
        name: 'Locker Metálico Multi-casillero',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria1.png',
        desc: 'Casilleros metálicos reforzados con ranuras de ventilación y chapa individual.',
        viewer3d: {
            empty: '',
            full: ''
        },
        gallery2d: [],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria1.png'
        ],
        specs: [
            { label: 'Compartimentos', value: '2, 3, 4, 6 o 12 casilleros' },
            { label: 'Cierre', value: 'Chapa con llave o portacandado' }
        ]
    },
    {
        id: 'fruvers',
        familyId: 'equipamiento-tienda',
        subfamilyId: 'sub-fruvers',
        name: 'Exhibidor Fruver Central',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria2.png',
        desc: 'Mueble con bandeja inclinada para contenedores plásticos de frutas y vegetales.',
        viewer3d: {
            empty: '',
            full: ''
        },
        gallery2d: [],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria2.png'
        ],
        specs: [
            { label: 'Estructura', value: 'Tubo de acero con recubrimiento anticorrosivo' }
        ]
    },
    {
        id: 'vitrinas',
        familyId: 'vitrinas-exhibidores',
        subfamilyId: 'sub-vitrinas-vidrio',
        name: 'Vitrina Vertical con Vidrio Templado',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria5.png',
        desc: 'Exhibidor cerrado con cristales templados de seguridad y repisas ajustables.',
        viewer3d: {
            empty: '',
            full: ''
        },
        gallery2d: [],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria5.png'
        ],
        specs: [
            { label: 'Seguridad', value: 'Chapa de seguridad de cilindro' }
        ]
    }
];