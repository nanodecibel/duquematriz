import { Product, Subfamily } from './product.model';

import { Family } from './product.model';

export const COMMERCIAL_FAMILIES: Family[] = [
  { 
    id: 'linea-comercial-general', 
    name: 'Equipamiento Comercial', 
    icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/estanterias-metalicas.png' 
  }
];

// --- SUBFAMILIAS DE LA LÍNEA COMERCIAL ---
export const COMMERCIAL_SUBFAMILIES: Subfamily[] = [
    {
        id: 'gondolas',
        familyId: 'linea-comercial-general',
        name: 'Góndolas de Exhibición',
        desc: 'Sistemas versátiles para optimizar el espacio de venta y la exhibición de productos en locales comerciales.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria7.png'
    },
    {
        id: 'cajas-y-counters',
        familyId: 'linea-comercial-general',
        name: 'Cajas de Pago y Counters',
        desc: 'Módulos ergonómicos y funcionales diseñados para la atención al cliente y puntos de cobro.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria8.png'
    },
    {
        id: 'almacenamiento-y-servicio',
        familyId: 'linea-comercial-general',
        name: 'Lockers y Servicios',
        desc: 'Soluciones duraderas para el resguardo de pertenencias y organización interna comercial.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria1.png'
    },
    {
        id: 'equipamiento-tienda',
        familyId: 'linea-comercial-general',
        name: 'Equipamiento de Tienda y Movilidad',
        desc: 'Fruvers, vitrinas, coches de compra y accesorios para enriquecer la experiencia de compra.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria2.png'
    }
];

// --- PRODUCTOS DE LA LÍNEA COMERCIAL ---
export const COMMERCIAL_PRODUCTS: Product[] = [
    // 1. SUBFAMILIA: GÓNDOLAS
    {
        id: 'gondola-bilateral',
        familyId: 'linea-comercial-general',
        subfamilyId: 'gondolas',
        name: 'Góndola Bilateral',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria7.png',
        desc: 'Exhibidor central de doble cara ideal para pasillos en supermercados y tiendas.',
        specs: [
            { label: 'Altura estándar', value: '1400, 1600, 1800, 2000 [mm]' },
            { label: 'Frente de bandeja', value: '900, 1000, 1200 [mm]' },
            { label: 'Capacidad por bandeja', value: '70 - 120 [kg]' }
        ]
    },
    {
        id: 'gondola-tope',
        familyId: 'linea-comercial-general',
        subfamilyId: 'gondolas',
        name: 'Góndola Tope',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria8.png',
        desc: 'Diseñada para ubicarse en los extremos de las góndolas bilaterales captando atención inmediata.',
        specs: [
            { label: 'Altura estándar', value: '1400, 1600, 1800 [mm]' },
            { label: 'Ancho de bandeja', value: '700, 900 [mm]' }
        ]
    },
    {
        id: 'gondola-de-pared',
        familyId: 'linea-comercial-general',
        subfamilyId: 'gondolas',
        name: 'Góndola de Pared',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria3.png',
        desc: 'Estructura modular perimetral para aprovechar al máximo los muros del local.',
        specs: [
            { label: 'Altura estándar', value: '1800, 2000, 2200, 2400 [mm]' },
            { label: 'Frente de bandeja', value: '900, 1000, 1200 [mm]' }
        ]
    },
    {
        id: 'gondola-cuatro-lados',
        familyId: 'linea-comercial-general',
        subfamilyId: 'gondolas',
        name: 'Góndola Cuatro Lados',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria4.png',
        desc: 'Isla de exhibición 360 grados ideal para destacar productos promocionales.',
        specs: [
            { label: 'Dimensiones base', value: '1200 x 1200 [mm]' },
            { label: 'Altura estándar', value: '1400, 1600 [mm]' }
        ]
    },
    {
        id: 'gondola-puntera',
        familyId: 'linea-comercial-general',
        subfamilyId: 'gondolas',
        name: 'Góndola Puntera',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria5.png',
        desc: 'Cabecera promocional de alta visibilidad para áreas de tráfico constante.',
        specs: [
            { label: 'Frente de bandeja', value: '800, 900 [mm]' }
        ]
    },

    // 2. SUBFAMILIA: CAJAS Y COUNTERS
    {
        id: 'cajas-de-pago',
        familyId: 'linea-comercial-general',
        subfamilyId: 'cajas-y-counters',
        name: 'Cajas de Pago',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria6.png',
        desc: 'Módulos Check-out metálicos con banda transportadora o cubierta plana de acero inoxidable.',
        specs: [
            { label: 'Largo total', value: '1500, 1800, 2200 [mm]' },
            { label: 'Acabado', value: 'Pintura electrostática y Acero Inoxidable' }
        ]
    },
    {
        id: 'counters',
        familyId: 'linea-comercial-general',
        subfamilyId: 'cajas-y-counters',
        name: 'Counters de Atención',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria7.png',
        desc: 'Mostradores de recepción y servicio al cliente totalmente personalizables.',
        specs: [
            { label: 'Configuración', value: 'Recto, en L, o semi-curvo' }
        ]
    },

    // 3. SUBFAMILIA: LOCKERS Y SERVICIO
    {
        id: 'lockers-de-servicios',
        familyId: 'linea-comercial-general',
        subfamilyId: 'almacenamiento-y-servicio',
        name: 'Lockers de Servicios',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria1.png',
        desc: 'Casilleros metálicos ventilados para personal o custodia de bolsos de clientes.',
        specs: [
            { label: 'Compartimentos', value: '2, 3, 4, 6 o 12 casilleros' },
            { label: 'Cierre', value: 'Chapa con llave o porta-candado' }
        ]
    },

    // 4. SUBFAMILIA: EQUIPAMIENTO DE TIENDA
    {
        id: 'fruvers',
        familyId: 'linea-comercial-general',
        subfamilyId: 'equipamiento-tienda',
        name: 'Módulos Fruver',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria2.png',
        desc: 'Exhibidores especializados para frutas y verduras con inclinación óptima.',
        specs: [
            { label: 'Estructura', value: 'Acero con bandejas plásticas o madera tratada' }
        ]
    },
    {
        id: 'vitrinas',
        familyId: 'linea-comercial-general',
        subfamilyId: 'equipamiento-tienda',
        name: 'Vitrinas Comerciales',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria3.png',
        desc: 'Exhibidores cerrados con vidrio templado e iluminación integrada para productos de alto valor.',
        specs: [
            { label: 'Seguridad', value: 'Chapa de seguridad y cristal templado' }
        ]
    },
    {
        id: 'coches-de-compra',
        familyId: 'linea-comercial-general',
        subfamilyId: 'equipamiento-tienda',
        name: 'Coches de Compra',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria4.png',
        desc: 'Carritos metálicos cromados de alta maniobrabilidad y resistencia al uso continuo.',
        specs: [
            { label: 'Capacidad', value: '80L, 120L, 180L' }
        ]
    },
    {
        id: 'accesorios',
        familyId: 'linea-comercial-general',
        subfamilyId: 'equipamiento-tienda',
        name: 'Accesorios y Gancheras',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria5.png',
        desc: 'Complementos metálicos para góndolas: ganchos, porta-precios, separadores y mallas.',
        specs: [
            { label: 'Compatibilidad', value: 'Sistemas estándar de perforación perimetral' }
        ]
    }
];