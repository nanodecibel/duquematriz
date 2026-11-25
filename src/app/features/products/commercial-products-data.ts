import { Family, Product, Subfamily } from './product.model';

// 1. FAMILIAS DE LA LÍNEA COMERCIAL
export const COMMERCIAL_FAMILIES: Family[] = [
  { id: 'gondolas', name: 'Góndolas', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/gondola.png' },
  { id: 'lockers', name: 'Canceles', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/locker.png' },
  { id: 'cajas-de-pago', name: 'Cajas de Pago', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/cajas-de-pago.png' },
  { id: 'fruvers', name: 'Fruvers', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/fruvers.png' },
  { id: 'mobiliario', name: 'Mobiliario', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/moviliarios.png' },
  { id: 'coches-de-supermercado', name: 'Coches de Supermercado', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/coches-supermercado.png' }
];

// 2. SUBFAMILIAS DE LA LÍNEA COMERCIAL (vinculadas por familyId a COMMERCIAL_FAMILIES)
export const COMMERCIAL_SUBFAMILIES: Subfamily[] = [    
    // Pertenecientes a: Lockers
    {
        id: 'lockers-con-candado',
        familyId: 'lockers',
        name: 'Canceles con candado',
        desc: 'Este cancel metálico está fabricado con acero de alta resistencia, el mismo está diseñado para el almacenamiento seguro y organizado de objetos personales. Incorpora compartimentos abatibles e individuales con sistema de cierre mediante candados, ofreciendo durabilidad, protección y funcionalidad para entornos comerciales, industriales, educativos y corporativos.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery-real/candado-9puertas3.png'
    },
    {
        id: 'lockers-con-cerradura',
        familyId: 'lockers',
        name: 'Canceles con cerradura',
        desc: 'Este cancel metálico está fabricado con acero de alta resistencia, el mismo está diseñado para el almacenamiento seguro y organizado de objetos personales. Incorpora compartimentos abatibles e individuales con sistema de cierre mediante cerraduras con llave, ofreciendo durabilidad, protección y funcionalidad para entornos comerciales, industriales, educativos y corporativos.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery-real/cerradura-12puertas7.png'
    },
    // Perteneciente a: Cajas de Pago
    {
        id: 'caja-tipo-c',
        familyId: 'cajas-de-pago',
        name: 'Caja Tipo C',
        desc: 'Fabricados en acero de alta resistencia, diseñados para optimizar la ergonomía del operador y agilizar la atención en puntos de venta. Disponibles con bordes de protección en perfil plástico o acero inoxidable para absorber impactos y prevenir el desgaste diario, combinan funcionalidad, seguridad y durabilidad en supermercados y locales comerciales.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery-real/C4.png'
    },
    {
        id: 'caja-tipo-l',
        familyId: 'cajas-de-pago',
        name: 'Caja Tipo L',
        desc: 'estructura metálica robusta y diseño angular ergonómico que optimiza la superficie de trabajo del cajero. Con opciones de acabado en perfil plástico o acero inoxidable, brindan alta resistencia frente al roce continuo, seguridad y máxima eficiencia operativa en autoservicios y tiendas comerciales.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery-real/L3.png'
    },
    {
        id: 'accesorios-cajas-de-pago',
        familyId: 'cajas-de-pago',
        name: 'Accesorios',
        desc: 'Elementos y aditamentos de alta resistencia desarrollados para optimizar la funcionalidad y seguridad de las cajas de pago. Permiten adaptar cada estación de cobro a las necesidades operativas del local, brindando mayor organización, protección estructural y eficiencia en la atención al cliente.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/cajaConAccesorios.png'
    },
    // Perteneciente a: Moviliario
    {
        id: 'vitrinas',
        familyId: 'mobiliario',
        name: 'Vitrinas',
        desc: 'Línea de vitrinas mostrador con geometrías curvas convexas y cóncavas que optimizan la presentación y el resguardo de productos en el punto de venta. Fabricadas con materiales de alta durabilidad, permiten configurar islas o esquinas de atención continua mejorando la experiencia visual del cliente y el aprovechamiento del espacio comercial.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery-real/convexa2.png'
    },
    // Perteneciente a: Coches de supermercado
    {
        id: 'canastas-plasticas',
        familyId: 'coches-de-supermercado',
        name: 'Canastas Plásticas',
        desc: 'Soluciones prácticas y ergonómicas fabricadas en plástico de alta resistencia para agilizar la experiencia de compra en supermercados, autoservicios y tiendas comerciales. Disponibles en versiones con haladeras de mano o con sistema de ruedas, ofrecen durabilidad, estabilidad y comodidad en el traslado de productos',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery-real/ruedas4.png'
    },
    //Perteneciente a: Gondolas
    {
        id: 'accesorios-gondolas',
        familyId: 'gondolas',
        name: 'Accesorios',
        desc: 'Complementos modulares fabricados en acero de alta resistencia para personalizar, delimitar y optimizar la exhibición de productos en góndolas comerciales.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/accesorios.jpg'
    },
    {
        id: 'cercos-gondolas',
        familyId: 'gondolas',
        parentId: 'accesorios-gondolas',
        name: 'Cercos',
        desc: 'Topes y barreras perimetrales en varilla o plancha metálica diseñados para evitar la caída de mercancía y mantener el orden en las bandejas de exhibición.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla1.png'
    },
    {
        id: 'ganchos-gondolas',
        familyId: 'gondolas',
        parentId: 'accesorios-gondolas',
        name: 'Ganchos',
        desc: 'Línea completa de ganchos metálicos fabricados en varilla de acero de alta resistencia para exhibición vertical de productos empacados y blísteres. Disponibles en configuraciones simples y dobles con distintos sistemas de acople (barra, panel ranurado y panel perforado) para adaptarse a cualquier estructura comercial.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/gallery2d/ranurado1.png'
    },
    {
        id: 'bandejas-gondolas',
        familyId: 'gondolas',
        parentId: 'accesorios-gondolas',
        name: 'Bandejas',
        desc: 'Línea de bandejas metálicas especializadas fabricadas en acero de alta resistencia con acoples laterales para montaje directo en góndolas. Diseñadas para optimizar la organización y visibilidad de productos específicos como libros, revistas o mercadería clasificada por compartimentos en el punto de venta.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/gallery2d/divisiones1.png'
    },
    {
        id: 'soportes-gondolas',
        familyId: 'gondolas',
        parentId: 'accesorios-gondolas',
        name: 'Soportes',
        desc: 'Línea de soportes metálicos fabricados en varilla de acero de alta resistencia con acoples diseñados para montaje directo en barras o estructuras de góndola. Soluciones específicas para exhibir artículos esféricos o vajilla de forma segura, ordenada y con total visibilidad en el punto de venta.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/gallery2d/balon1.png'
    },

    // NIVEL 3A: Cuelga de 'cercos-gondolas'
    {
        id: 'cercos-laterales',
        familyId: 'gondolas',
        parentId: 'cercos-gondolas',
        name: 'Laterales',
        desc: 'Cercos de contención diseñados para los extremos laterales de las bandejas, disponibles en acabado de varilla o plancha metálica.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/gallery2d/plancha1.png'
    },
    {
        id: 'cercos-frontales',
        familyId: 'gondolas',
        parentId: 'cercos-gondolas',
        name: 'Frontales',
        desc: 'Cercos de contención frontal que aseguran los artículos en el borde delantero de la bandeja sin obstruir su visibilidad.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla1.png'
    },
        {
        id: 'gancho-simple',
        familyId: 'gondolas',
        parentId: 'ganchos-gondolas',
        name: 'Simple',
        desc: 'Ganchos metálicos de una sola varilla fabricados en acero de alta resistencia con extremo frontal inclinado hacia arriba para evitar la caída de los productos. Ideales para exhibición ligera y organizada de artículos empacados en barra, panel ranurado o tablero perforado.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/gallery2d/perforado1.png'
    },
    {
        id: 'gancho-doble',
        familyId: 'gondolas',
        parentId: 'ganchos-gondolas',
        name: 'Doble',
        desc: 'Ganchos metálicos de doble varilla paralela fabricados en acero de alta resistencia, equipados con barra frontal horizontal en la varilla superior para colocar portaetiquetas o precios y punta inclinada en la varilla inferior. Brindan mayor capacidad de carga, estabilidad y visibilidad de precios en el punto de venta.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/gallery2d/perforado1.png'
    },
    {
        id: 'bandeja-para-libros',
        familyId: 'gondolas',
        parentId: 'bandejas-gondolas',
        name: 'Bandeja para libros',
        desc: 'Bandejas escalonadas de acero de alta resistencia diseñadas para la exhibición frontal y ordenada de libros, revistas, cuadernos y material editorial. Disponibles en fabricación de varilla metálica o plancha de acero plegada, garantizan máxima visibilidad de las portadas y fácil acceso para el cliente.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/gallery2d/plancha1.png',

    }
    ,
    {
        id: 'portaprecios',
        familyId: 'gondolas',
        parentId: 'accesorios-gondolas',
        name: 'Porta-precios',
        desc: 'Línea de accesorios de señalización fabricados en PVC transparente y polímeros de alta durabilidad para la identificación clara de precios, códigos de barras y promociones en el punto de venta. Disponibles en formatos tipo blíster para ganchos y flejes continuos para repisas o bandejas de góndola.',
        image:'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/gallery2d/blister1.png'
    },
    {
        id: 'portarotulos',
        familyId: 'gondolas',
        parentId: 'accesorios-gondolas',
        name: 'Porta-rótulos',
        desc: 'Línea de cenefas y porta-rótulos superiores fabricados en acero de alta resistencia con soportes laterales de montaje directo en los postes de la góndola. Diseñados para destacar marcas, categorías de producto o promociones en altura, disponibles en versiones con caja de luz integrada y sin iluminación.',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/gallery2d/iluminado1.png'

    },

];

// 3. PRODUCTOS DE LA LÍNEA COMERCIAL (vinculados por familyId y subfamilyId)
export const COMMERCIAL_PRODUCTS: Product[] = [
    {
        id: 'cerco-lateral-varilla',
        familyId: 'gondolas',
        subfamilyId: 'cercos-laterales',
        name: 'Cerco Lateral Varilla',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/gallery2d/lateralVarilla1.png',
        desc: 'Tope lateral fabricado en varilla de acero de alta resistencia diseñado para contener productos en los extremos de la bandeja sin restar visibilidad ni iluminación.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/viewer3d/Cerco_lateral_varilla_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/viewer3d/Cerco_lateral_varilla_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/gallery2d/lateralVarilla1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/gallery2d/lateralVarilla2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/gallery2d/lateralVarilla3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/gallery2d/lateralVarilla4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/gallery2d/lateralVarilla5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/gallery2d/lateralVarilla6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-varilla/gallery2d/lateralVarilla7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Fondo', value: '250, 300, 350, 400, 450 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'cerco-lateral-plancha',
        familyId: 'gondolas',
        subfamilyId: 'cercos-laterales',
        name: 'Cerco Lateral Plancha',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/gallery2d/plancha1.png',
        desc: 'Panel lateral sólido fabricado en plancha metálica de alta durabilidad, ideal para delimitar secciones y evitar el deslizamiento de artículos en los extremos de la bandeja.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/viewer3d/Cerco_lateral_plancha_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/viewer3d/Cerco_lateral_plancha_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/gallery2d/plancha1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/gallery2d/plancha2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/gallery2d/plancha3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/gallery2d/plancha4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/gallery2d/plancha5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/gallery2d/plancha6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/lateral-plancha/gallery2d/plancha7.png'  
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Fondo', value: '250, 300, 350, 400, 450 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'cerco-frontal-varilla',
        familyId: 'gondolas',
        subfamilyId: 'cercos-frontales',
        name: 'Cerco Frontal Varilla',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla1.png',
        desc: 'Barrera frontal de varilla metálica que asegura la mercancía en el borde delantero de la bandeja, permitiendo una lectura clara de etiquetas y precios.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/viewer3d/Cerco_frontal_varilla_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/viewer3d/Cerco_frontal_varilla_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-varilla/gallery2d/varilla7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'cerco-frontal-plancha',
        familyId: 'gondolas',
        subfamilyId: 'cercos-frontales',
        name: 'Cerco Frontal Plancha',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/gallery2d/plancha2.png',
        desc: 'Tope frontal en plancha de acero plegada que brinda máxima retención y un acabado limpio para mercancía apilada o en envases delicados.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/viewer3d/Cerco_frontal_plancha_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/viewer3d/Cerco_frontal_plancha_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/gallery2d/plancha1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/gallery2d/plancha2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/gallery2d/plancha3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/gallery2d/plancha4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/gallery2d/plancha5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/gallery2d/plancha6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/cercos/frontal-plancha/gallery2d/plancha7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
{
        id: 'gancho-simple-barra',
        familyId: 'gondolas',
        subfamilyId: 'gancho-simple',
        name: 'Gancho Simple Para Barra',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/gallery2d/barra1.png',
        desc: 'Gancho simple fabricado en varilla de acero de alta resistencia con platina superior doblada tipo gancho en U para montaje directo sobre barras rectangulares de góndola. Cuenta con extremo frontal ligeramente elevado que asegura los productos empacados y facilita su reposición rápida.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/viewer3d/Gancho_simple_barra_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/viewer3d/Gancho_simple_barra_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/gallery2d/barra1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/gallery2d/barra2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/gallery2d/barra3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/gallery2d/barra4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/gallery2d/barra5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/gallery2d/barra6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/barra/gallery2d/barra7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Largo', value: '200, 250, 300, 350, 400 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'gancho-simple-ranurado',
        familyId: 'gondolas',
        subfamilyId: 'gancho-simple',
        name: 'Gancho Simple Ranurado',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/gallery2d/ranurado1.png',
        desc: 'Gancho simple de acero de alta resistencia con platina posterior angulada diseñada para encajar de forma firme en paneles ranurados (slatwall). Incorpora varilla con punta elevada para evitar deslizamientos y mantener la exhibición ordenada en muros y góndolas ranuradas.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/viewer3d/Gancho_simple_ranurado_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/viewer3d/Gancho_simple_ranurado_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/gallery2d/ranurado1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/gallery2d/ranurado2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/gallery2d/ranurado3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/gallery2d/ranurado4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/gallery2d/ranurado5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/gallery2d/ranurado6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/ranurado/gallery2d/ranurado7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Largo', value: '200, 250, 300, 350, 400 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'gancho-simple-perforado',
        familyId: 'gondolas',
        subfamilyId: 'gancho-simple',
        name: 'Gancho Simple Perforado',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/gallery2d/perforado1.png',
        desc: 'Gancho simple fabricado en varilla de acero de alta resistencia con doble patilla superior en forma de U y tope inferior de apoyo para tableros o fondos metálicos perforados. Su sistema de doble anclaje evita que el gancho gire o se desprenda al retirar los productos.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/viewer3d/Gancho_simple_perforado_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/viewer3d/Gancho_simple_perforado_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/gallery2d/perforado1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/gallery2d/perforado2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/gallery2d/perforado3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/gallery2d/perforado4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/gallery2d/perforado5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/gallery2d/perforado6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-simple/perforado/gallery2d/perforado7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Largo', value: '200, 250, 300, 350, 400 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'gancho-doble-barra',
        familyId: 'gondolas',
        subfamilyId: 'gancho-doble',
        name: 'Gancho Doble Para Barra',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/gallery2d/barra1.png',
        desc: 'Gancho doble fabricado en acero de alta resistencia con acople superior en U para barras rectangulares de góndola. Combina una varilla inferior con punta elevada para colgar mercadería y una varilla superior con barra transversal en T ideal para portaetiquetas o identificación de precios.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/viewer3d/Gancho_doble_barra_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/viewer3d/Gancho_doble_barra_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/gallery2d/barra1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/gallery2d/barra2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/gallery2d/barra3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/gallery2d/barra4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/gallery2d/barra5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/gallery2d/barra6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/barra/gallery2d/barra7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Largo', value: '200, 250, 300, 350, 400 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'gancho-doble-ranurado',
        familyId: 'gondolas',
        subfamilyId: 'gancho-doble',
        name: 'Gancho Doble Ranurado',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/gallery2d/ranurado1.png',
        desc: 'Gancho doble de acero de alta resistencia con platina posterior de enganche directo para paneles ranurados (slatwall). Su estructura de doble varilla soporta mayor peso sin flexionarse e incluye barra frontal en T en el nivel superior para exhibir precios o códigos de producto.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/viewer3d/Gancho_doble_ranurado_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/viewer3d/Gancho_doble_ranurado_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/gallery2d/ranurado1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/gallery2d/ranurado2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/gallery2d/ranurado3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/gallery2d/ranurado4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/gallery2d/ranurado5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/gallery2d/ranurado6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/ranurado/gallery2d/ranurado7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Largo', value: '200, 250, 300, 350, 400 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'gancho-doble-perforado',
        familyId: 'gondolas',
        subfamilyId: 'gancho-doble',
        name: 'Gancho Doble Perforado',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/gallery2d/perforado1.png',
        desc: 'Gancho doble fabricado en acero de alta resistencia con doble pin superior de inserción y apoyo inferior para paneles o respaldos perforados. Ofrece máxima firmeza contra movimientos laterales y cuenta con barra transversal frontal en la varilla superior para portaprecios.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/viewer3d/Gancho_doble_perforado_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/viewer3d/Gancho_doble_perforado_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/gallery2d/perforado1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/gallery2d/perforado2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/gallery2d/perforado3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/gallery2d/perforado4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/gallery2d/perforado5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/gallery2d/perforado6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/ganchos/gancho-doble/perforado/gallery2d/perforado7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Largo', value: '200, 250, 300, 350, 400 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'bandeja-libros-varilla',
        familyId: 'gondolas',
        subfamilyId: 'bandeja-para-libros',
        name: 'Bandeja Para Libros Varilla',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/gallery2d/varilla1.png',
        desc: 'Bandeja exhibidora escalonada fabricada en varilla de acero de alta resistencia con soportes laterales de enganche directo a la góndola. Su estructura abierta tipo rejilla aporta ligereza visual, evita la acumulación de polvo y permite exhibir libros, revistas o catálogos en varios niveles de altura con total visibilidad.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/viewer3d/Bandeja_para_libros_con_varilla_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/viewer3d/Bandeja_para_libros_con_varilla_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/gallery2d/varilla1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/gallery2d/varilla2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/gallery2d/varilla3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/gallery2d/varilla4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/gallery2d/varilla5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/gallery2d/varilla6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-varilla/gallery2d/varilla7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Medidas Disponibles de Fondo', value: '350, 400, 450 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ],
        specTables: [
            {
                title: 'Combinaciones Disponibles (Frente × Fondo)',
                columns: ['Frente [mm]', 'Fondo [mm]'],
                rows: [
                    ['570', '350'],
                    ['570', '400'],
                    ['570', '450'],
                    ['855', '350'],
                    ['855', '400'],
                    ['855', '450'],
                    ['955', '350'],
                    ['955', '400'],
                    ['955', '450'],
                    ['1220', '350'],
                    ['1220', '400'],
                    ['1220', '450']
                ]
            }
        ]
    },
    {
        id: 'bandeja-libros-plancha',
        familyId: 'gondolas',
        subfamilyId: 'bandeja-para-libros',
        name: 'Bandeja Para Libros Plancha',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/gallery2d/plancha1.png',
        desc: 'Bandeja exhibidora escalonada fabricada en plancha de acero plegada de alta resistencia con costados laterales de anclaje rápido. Sus peldaños sólidos brindan un soporte continuo y firme para libros pesados, carpetas o revistas de gran formato, manteniendo las portadas perfectamente alineadas.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/viewer3d/Bandeja_para_libros_plancha_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/viewer3d/Bandeja_para_libros_plancha_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/gallery2d/plancha1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/gallery2d/plancha2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/gallery2d/plancha3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/gallery2d/plancha4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/gallery2d/plancha5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/gallery2d/plancha6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-libros-plancha/gallery2d/plancha7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Medidas Disponibles de Fondo', value: '350, 400, 450 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ],
        specTables: [
            {
                title: 'Combinaciones Disponibles (Frente × Fondo)',
                columns: ['Frente [mm]', 'Fondo [mm]'],
                rows: [
                    ['570', '350'],
                    ['570', '400'],
                    ['570', '450'],
                    ['855', '350'],
                    ['855', '400'],
                    ['855', '450'],
                    ['955', '350'],
                    ['955', '400'],
                    ['955', '450'],
                    ['1220', '350'],
                    ['1220', '400'],
                    ['1220', '450']
                ]
            }
        ]
    },
    {
        id: 'bandeja-con-divisiones',
        familyId: 'gondolas',
        subfamilyId: 'bandejas-gondolas',
        name: 'Bandeja Con Divisiones',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/gallery2d/divisiones1.png',
        desc: 'Bandeja metálica fabricada en plancha de acero de alta resistencia con múltiples ranuras internas y separadores ajustables. Permite crear compartimentos a medida para clasificar mercadería pequeña, papelería, accesorios o productos variados de forma ordenada y sin que se mezclen en la góndola.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/viewer3d/Bandeja_con_divisiones_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/viewer3d/Bandeja_con_divisiones_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/gallery2d/divisiones1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/gallery2d/divisiones2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/gallery2d/divisiones3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/gallery2d/divisiones4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/gallery2d/divisiones5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/gallery2d/divisiones6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bandejas/bandeja-divisiones/gallery2d/divisiones7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Medidas Disponibles de Fondo', value: '350, 400, 450 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ],
        specTables: [
            {
                title: 'Combinaciones Disponibles (Frente × Fondo)',
                columns: ['Frente [mm]', 'Fondo [mm]'],
                rows: [
                    ['570', '350'],
                    ['570', '400'],
                    ['570', '450'],
                    ['855', '350'],
                    ['855', '400'],
                    ['855', '450'],
                    ['955', '350'],
                    ['955', '400'],
                    ['955', '450'],
                    ['1220', '350'],
                    ['1220', '400'],
                    ['1220', '450']
                ]
            }
        ]
    },
    {
        id: 'soporte-balones',
        familyId: 'gondolas',
        subfamilyId: 'soportes-gondolas',
        name: 'Soporte De Balones',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/gallery2d/balon1.png',
        desc: 'Soporte metálico fabricado en varilla de acero de alta resistencia con aro circular de sujeción, acople superior en U para barra rectangular y barra transversal frontal en T para portaprecios. Diseñado para exhibir balones deportivos de distintos tamaños de manera estable y accesible sin ocupar espacio en los estantes.',
        viewer3d: { empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/viewer3d/Soportes_balones_GBL_comp.glb',
             full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/viewer3d/Soportes_balones_GBL_comp.glb' },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/gallery2d/balon1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/gallery2d/balon2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/gallery2d/balon3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/gallery2d/balon4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/gallery2d/balon5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/gallery2d/balon6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/para-balones/gallery2d/balon7.png'
        ],
        galleryReal: [],
        specs: []
    },
    {
        id: 'soporte-platillero',
        familyId: 'gondolas',
        subfamilyId: 'soportes-gondolas',
        name: 'Soporte Platillero',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/gallery2d/platillero5.png',
        desc: 'Exhibidor vertical escalonado fabricado en varilla de acero de alta resistencia con múltiples niveles curvos de apoyo y abrazaderas superiores de fijación. Permite almacenar y exhibir platos de distintos diámetros de forma segura, evitando deslizamientos y maximizando el aprovechamiento vertical en áreas de menaje y hogar.',
        viewer3d: { empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/viewer3d/Soporte_platillero_GBL_comp.glb',
             full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/viewer3d/Soporte_platillero_GBL_comp.glb' },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/gallery2d/platillero1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/gallery2d/platillero2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/gallery2d/platillero3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/gallery2d/platillero4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/gallery2d/platillero5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/gallery2d/platillero6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/soportes/platillero/gallery2d/platillero7.png'
        ],
        galleryReal: [],
        specs: []
    },
{
        id: 'blister-para-ganchos',
        familyId: 'gondolas',
        subfamilyId: 'portaprecios',
        name: 'Blister Para Ganchos',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/gallery2d/blister1.png',
        desc: 'Porta-etiqueta individual fabricado en PVC con clip superior cilíndrico de sujeción a presión para varillas de ganchos dobles y frontal transparente de fácil inserción. Permite exhibir precios, códigos de barras y descripciones de forma nítida, ordenada y protegida frente al manejo diario en tienda.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/viewer3d/Blisters_para_ganchos_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/viewer3d/Blisters_para_ganchos_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/gallery2d/blister1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/gallery2d/blister2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/gallery2d/blister3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/gallery2d/blister4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/gallery2d/blister5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/gallery2d/blister6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/blister-para-ganchos/gallery2d/blister7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Generales (Frente × Alto)', value: '70 × 43 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
{
        id: 'flejes-para-bandejas',
        familyId: 'gondolas',
        subfamilyId: 'portaprecios',
        name: 'Flejes Para Bandejas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/gallery2d/fleje1.png',
        desc: 'Perfil continuo fabricado en PVC de alta resistencia con visor frontal transparente y canal posterior de fijación para el borde delantero de bandejas y repisas. Facilita el deslizamiento, cambio rápido y lectura uniforme de etiquetas de precio y códigos de barra a lo largo de toda la góndola.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/viewer3d/Flejes_para_bandeja_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/viewer3d/Flejes_para_bandeja_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/gallery2d/fleje1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/gallery2d/fleje2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/gallery2d/fleje3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/gallery2d/fleje4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/gallery2d/fleje5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/gallery2d/fleje6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portaprecios/flejes-para-bandejas/gallery2d/fleje7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'portarotulos-iluminado',
        familyId: 'gondolas',
        subfamilyId: 'portarotulos',
        name: 'Porta-Rótulos Iluminado',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/gallery2d/iluminado1.png',
        desc: 'Caja de luz superior fabricada en estructura metálica de acero con panel frontal translúcido para gráfica publicitaria, soportes laterales de enganche a la góndola y cable de alimentación eléctrica integrado. Proporciona retroiluminación uniforme de alto impacto visual para resaltar secciones, marcas o promociones clave en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/viewer3d/Portarotulo_con_iluminacion_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/viewer3d/Portarotulo_con_iluminacion_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/gallery2d/iluminado1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/gallery2d/iluminado2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/gallery2d/iluminado3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/gallery2d/iluminado4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/gallery2d/iluminado5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/gallery2d/iluminado6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/iluminado/gallery2d/iluminado7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Medida de Altura', value: '200 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'portarotulos-sin-iluminacion',
        familyId: 'gondolas',
        subfamilyId: 'portarotulos',
        name: 'Porta-Rótulos Sin Iluminación',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/gallery2d/sin-iluminacion1.png',
        desc: 'Cenefa metálica superior fabricada en plancha de acero plegada con rieles de sujeción superior e inferior para gráfica intercambiable y brazos laterales de fijación rápida a la góndola. Ofrece una solución limpia, duradera y de fácil actualización para señalizar pasillos, categorías y publicidad sin requerir conexión eléctrica.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/viewer3d/Portarotulo_sin_iluminacion_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/viewer3d/Portarotulo_sin_iluminacion_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/gallery2d/sin-iluminacion1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/gallery2d/sin-iluminacion2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/gallery2d/sin-iluminacion3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/gallery2d/sin-iluminacion4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/gallery2d/sin-iluminacion5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/gallery2d/sin-iluminacion6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/portarotulos/sin-iluminacion/gallery2d/sin-iluminacion7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Medida de Altura', value: '150 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'barras',
        familyId: 'gondolas',
        subfamilyId: 'accesorios-gondolas',
        name: 'Barras',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/gallery2d/barra3.png',
        desc: 'Barra metálica fabricada en acero de alta resistencia con perfil rectangular y acoples laterales tipo uña para fijación directa en los postes de la góndola. Diseñada para exhibición colgada de productos mediante ganchos blíster o soportes, brindando máxima estabilidad y aprovechamiento vertical en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/viewer3d/Barras_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/viewer3d/Barras_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/gallery2d/barra1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/gallery2d/barra2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/gallery2d/barra3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/gallery2d/barra4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/gallery2d/barra5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/gallery2d/barra6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/barras/gallery2d/barra7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },  
    {
        id: 'bumpers',
        familyId: 'gondolas',
        subfamilyId: 'accesorios-gondolas',
        name: 'Bumpers',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/gallery2d/bumper6.png',
        desc: 'Defensa metálica perimetral fabricada en acero de alta resistencia con tubo frontal redondeado y soportes de anclaje directo a la estructura de la góndola. Diseñada para absorber y desviar impactos de coches de compras, transpaletas o carritos de carga, protegiendo la base y la mercadería exhibida en pasillos de alto tráfico.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/viewer3d/Bumper_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/viewer3d/Bumper_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/gallery2d/bumper1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/gallery2d/bumper2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/gallery2d/bumper3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/gallery2d/bumper4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/gallery2d/bumper5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/gallery2d/bumper6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-gondolas/bumpers/gallery2d/bumper7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'gondola-esquinera',
        familyId: 'gondolas',
        subfamilyId: '',
        name: 'Gondola Esquinera',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery-real/esquinera6.png',
        desc: 'Las góndolas esquineras son estructuras metálicas diseñadas para optimizar los espacios en esquinas comerciales, ofreciendo una exhibición eficiente y accesible de productos. Su diseño funcional, resistente y versátil permite una integración estética con la línea de mobiliario comercial, maximizando el aprovechamiento del área de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/viewer3d/Gondola_Esquinera_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/viewer3d/Gondola_Esquinera_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery2d/esquinera1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery2d/esquinera2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery2d/esquinera3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery2d/esquinera4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery2d/esquinera5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery2d/esquinera6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery2d/esquinera7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery-real/esquinera1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery-real/esquinera2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery-real/esquinera3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery-real/esquinera4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery-real/esquinera5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery-real/esquinera6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-esquinera/gallery-real/esquinera7.png'
        ],
        specs: []
    },
    {
        id: 'gondola-bilateral',
        familyId: 'gondolas',
        subfamilyId: '',
        name: 'Gondola Bilateral',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery-real/bilateral1.png',
        desc: 'La góndola bilateral es un sistema de exhibición comercial fabricado en acero de alta resistencia, diseñado para exhibir y optimizar el espacio de venta, además de facilitar la organización de productos por ambos lados. Su diseño modular permite ajustar las bandejas en altura, ofreciendo versatilidad, estabilidad y una presentación ordenada y atractiva de la mercadería.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/viewer3d/Gondola_Bilateral_GBL_empty_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/viewer3d/Gondola_Bilateral_GBL_full_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery2d/bilateral1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery2d/bilateral2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery2d/bilateral3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery2d/bilateral4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery2d/bilateral5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery2d/bilateral6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery2d/bilateral7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery-real/bilateral1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery-real/bilateral2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery-real/bilateral3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery-real/bilateral4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery-real/bilateral5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery-real/bilateral6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-bilateral/gallery-real/bilateral7.png'
        ],
        specs: []
    },
    {
        id: 'gondola-pared',
        familyId: 'gondolas',
        subfamilyId: '',
        name: 'Gondola De Pared',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery-real/pared1.png',
        desc: 'Las góndolas de pared son estructuras metálicas modulares diseñadas para optimizar el espacio comercial, facilitar la exhibición de productos y maximizar el aprovechamiento vertical. Cuenta con bandejas ajustables, alta resistencia estructural y un acabado duradero, combinando funcionalidad, estabilidad y una presentación profesional.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/viewer3d/Gondola_Pared_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/viewer3d/Gondola_Pared_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery2d/pared1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery2d/pared2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery2d/pared3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery2d/pared4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery2d/pared5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery2d/pared6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery2d/pared7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery-real/pared1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery-real/pared2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery-real/pared3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery-real/pared4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery-real/pared5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery-real/pared6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-pared/gallery-real/pared7.png'
        ],
        specs: []
    },
    {
        id: 'gondola-tope',
        familyId: 'gondolas',
        subfamilyId: '',
        name: 'Gondola Tope',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery-real/tope1.png',
        desc: 'Las góndola de tope o cabeceras son estructuras metálicas diseñadas para optimizar la exhibición de productos en los extremos de los pasillos, maximizando la visibilidad comercial y aprovechando eficientemente el espacio de venta. Su diseño funcional, resistente y versátil permite organizar diferentes categorías de productos, favoreciendo la accesibilidad y estimulando la compra por impulso.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/viewer3d/Gondola_Tope_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/viewer3d/Gondola_Tope_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery2d/tope1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery2d/tope2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery2d/tope3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery2d/tope4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery2d/tope5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery2d/tope6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery2d/tope7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery-real/tope1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery-real/tope2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery-real/tope3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery-real/tope4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery-real/tope5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery-real/tope6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-tope/gallery-real/tope7.png'
        ],
        specs: []
    },
{
        id: 'gondola-cuatro-lados',
        familyId: 'gondolas',
        subfamilyId: '',
        name: 'Gondola De Cuatro Lados',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery-real/4lados4.png',
        desc: 'La góndola de cuatro lados es una estructura metálica de exhibición diseñada para optimizar el espacio comercial y maximizar la visibilidad de los productos. Su diseño versátil de cuatro frentes permite la exhibición perimetral de mercancía, ofreciendo resistencia, estabilidad y accesibilidad desde todos sus lados.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/viewer3d/Gondola_Cuatro_Lados_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/viewer3d/Gondola_Cuatro_Lados_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery2d/4lados1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery2d/4lados2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery2d/4lados3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery2d/4lados4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery2d/4lados5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery2d/4lados6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery2d/4lados7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery-real/4lados1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery-real/4lados2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery-real/4lados3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery-real/4lados4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery-real/4lados5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery-real/4lados6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-cuatro-lados/gallery-real/4lados7.png'
        ],
        specs: [
            { label: 'Medidas Góndola 4 Lados (Frente × Fondo × Altura)', value: '1054 × 1054 × 1590 [mm] / 1104 × 1104 × 1590 [mm]' },
            { label: 'Medidas de Bandejas (Frente × Fondo)', value: '570 × 300 [mm] / 570 × 350 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'gondola-impulso',
        familyId: 'gondolas',
        subfamilyId: '',
        name: 'Gondola Impulso',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery-real/impulso1.png',
        desc: 'La góndola impulso es un exhibidor comercial diseñado para maximizar la visibilidad y fomentar la compra espontánea de productos. Su estructura resistente y funcional permite una organización eficiente de la mercadería, optimizando el espacio de exhibición en zonas estratégicas del punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/viewer3d/Gondola_Golosinera_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/viewer3d/Gondola_Golosinera_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery2d/impulso1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery2d/impulso2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery2d/impulso3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery2d/impulso4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery2d/impulso5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery2d/impulso6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery2d/impulso7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery-real/impulso1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery-real/impulso2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery-real/impulso3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery-real/impulso4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery-real/impulso5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery-real/impulso6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-impulso/gallery-real/impulso7.png'
        ],
        specs: [
            { label: 'Medidas de Góndola Impulso (Frente × Fondo × Altura)', value: '500 × 765 × 1400 [mm]' },
            { label: 'Medidas de Bandejas (Frente × Fondo)', value: '570 × 180 [mm]' },
            { label: 'Frente de la Barra', value: '570 [mm]' },
            { label: 'Medida del Gancho', value: '148 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },

    {
        id: 'gondola-rack',
        familyId: 'gondolas',
        subfamilyId: '',
        name: 'Gondola Rack',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery-real/rack4.png',
        desc: 'La góndola tipo rack combina la funcionalidad industrial, integra perfiles de resistencia estructural tipo rack, ofreciendo una mayor capacidad de carga y estabilidad. Ideal para la exhibición y almacenamiento de productos de mayor peso, optimizando el espacio y garantizando durabilidad y eficiencia en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/viewer3d/Gondola_Rack_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/viewer3d/Gondola_Rack_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery2d/rack1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery2d/rack2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery2d/rack3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery2d/rack4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery2d/rack5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery2d/rack6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery2d/rack7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery-real/rack1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery-real/rack2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery-real/rack3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery-real/rack4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery-real/rack5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery-real/rack6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-rack/gallery-real/rack7.png'
        ],
        specs: [
            { label: 'Frente de bandejas y bases', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Fondo de bases y bandejas', value: '250, 300, 350, 400, 450 [mm]' },
            { label: 'Altura de postes', value: '1200, 1480, 1680, 1970, 2170 [mm]' },
            { label: 'Altura de escalerillas', value: '3000, 3500, 4000 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ],
        specTables: [
            {
                title: 'Medidas de Bandejas y Bases (mm)',
                columns: ['Frente [mm]', 'Fondo [mm]'],
                rows: [
                    ['570', '250'],
                    ['570', '300'],
                    ['570', '350'],
                    ['570', '400'],
                    ['570', '450'],
                    ['855', '250'],
                    ['855', '300'],
                    ['855', '350'],
                    ['855', '400'],
                    ['855', '450'],
                    ['955', '250'],
                    ['955', '300'],
                    ['955', '350'],
                    ['955', '400'],
                    ['955', '450'],
                    ['1220', '250'],
                    ['1220', '300'],
                    ['1220', '350'],
                    ['1220', '400'],
                    ['1220', '450']
                ]
            },
            {
                title: 'Medidas de Postes (mm)',
                columns: ['Altura [mm]', 'Fondo [mm]'],
                rows: [
                    ['1200', '250'],
                    ['1200', '300'],
                    ['1200', '350'],
                    ['1200', '400'],
                    ['1200', '450'],
                    ['1480', '250'],
                    ['1480', '300'],
                    ['1480', '350'],
                    ['1480', '400'],
                    ['1480', '450'],
                    ['1680', '250'],
                    ['1680', '300'],
                    ['1680', '350'],
                    ['1680', '400'],
                    ['1680', '450'],
                    ['1970', '250'],
                    ['1970', '300'],
                    ['1970', '350'],
                    ['1970', '400'],
                    ['1970', '450'],
                    ['2170', '250'],
                    ['2170', '300'],
                    ['2170', '350'],
                    ['2170', '400'],
                    ['2170', '450']
                ]
            }
        ]
    },
{
        id: 'gondola-heavy-duty',
        familyId: 'gondolas',
        subfamilyId: '',
        name: 'Gondola Heavy Duty',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery-real/duty1.png',
        desc: 'La góndola heavy duty es un sistema de exhibición y almacenamiento de alta resistencia, diseñado para soportar cargas elevadas y optimizar el espacio comercial. Su estructura firme permite exhibir productos en bandejas y almacenar cajas adicionales en la parte superior, maximizando la capacidad de almacenamiento y aprovechando la altura del establecimiento.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/viewer3d/Gondola_Heavy_Duty_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/viewer3d/Gondola_Heavy_Duty_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery2d/duty1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery2d/duty2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery2d/duty3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery2d/duty4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery2d/duty5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery2d/duty6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery2d/duty7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery-real/duty1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery-real/duty2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery-real/duty3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery-real/duty4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery-real/duty5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery-real/duty6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/gondola-heavy-duty/gallery-real/duty7.png'
        ],
        specs: [
            { label: 'Frente de bandejas y bases', value: '570, 855, 955, 1220 [mm]' },
            { label: 'Fondo de bases y bandejas', value: '250, 300, 350, 400, 450 [mm]' },
            { label: 'Altura de postes', value: '1200, 1480, 1680, 1970, 2170 [mm]' },
            { label: 'Altura de escalerillas', value: '3000, 3500, 4000 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ],
        specTables: [
            {
                title: 'Medidas de Bandejas y Bases (mm)',
                columns: ['Frente [mm]', 'Fondo [mm]'],
                rows: [
                    ['570', '250'],
                    ['570', '300'],
                    ['570', '350'],
                    ['570', '400'],
                    ['570', '450'],
                    ['855', '250'],
                    ['855', '300'],
                    ['855', '350'],
                    ['855', '400'],
                    ['855', '450'],
                    ['955', '250'],
                    ['955', '300'],
                    ['955', '350'],
                    ['955', '400'],
                    ['955', '450'],
                    ['1220', '250'],
                    ['1220', '300'],
                    ['1220', '350'],
                    ['1220', '400'],
                    ['1220', '450']
                ]
            },
            {
                title: 'Medidas de Postes (mm)',
                columns: ['Altura [mm]', 'Fondo [mm]'],
                rows: [
                    ['1200', '250'],
                    ['1200', '300'],
                    ['1200', '350'],
                    ['1200', '400'],
                    ['1200', '450'],
                    ['1480', '250'],
                    ['1480', '300'],
                    ['1480', '350'],
                    ['1480', '400'],
                    ['1480', '450'],
                    ['1680', '250'],
                    ['1680', '300'],
                    ['1680', '350'],
                    ['1680', '400'],
                    ['1680', '450'],
                    ['1970', '250'],
                    ['1970', '300'],
                    ['1970', '350'],
                    ['1970', '400'],
                    ['1970', '450'],
                    ['2170', '250'],
                    ['2170', '300'],
                    ['2170', '350'],
                    ['2170', '400'],
                    ['2170', '450']
                ]
            }
        ]
    },
{
        id: 'locker-con-candado-4-puertas',
        familyId: 'lockers',
        subfamilyId: 'lockers-con-candado',
        name: 'Cancel Con Candado De 4 Puertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery-real/candado-4puertas1.png',
        desc: 'Cancel metálico fabricado en acero de alta resistencia con cuatro amplios compartimentos individuales. Su mayor altura interna permite guardar mochilas, cascos, indumentaria y equipos voluminosos de forma segura mediante cierre portacandado, ofreciendo máxima durabilidad y ventilación para industrias, gimnasios y centros operativos.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/viewer3d/Locker_4_Puertas_Candado_GBL_close_empty_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/viewer3d/Locker_4_Puertas_Candado_GBL_open_full_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery2d/candado-4puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery2d/candado-4puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery2d/candado-4puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery2d/candado-4puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery2d/candado-4puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery2d/candado-4puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery2d/candado-4puertas7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery-real/candado-4puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery-real/candado-4puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery-real/candado-4puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery-real/candado-4puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery-real/candado-4puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery-real/candado-4puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-4-puertas/gallery-real/candado-4puertas7.png'            
        ],
        specs: [
            { label: 'Medidas (Frente × Fondo × Altura)', value: '720 × 400 × 1800 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'locker-con-candado-6-puertas',
        familyId: 'lockers',
        subfamilyId: 'lockers-con-candado',
        name: 'Cancel Con Candado De 6 Puertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery-real/candado-6puertas1.png',
        desc: 'Cancel metálico estructurado en acero de alta resistencia con seis compartimentos abatibles independientes. Diseñado para equilibrar capacidad de almacenamiento y optimización de espacio en vestidores y áreas de personal, incorpora cierre para candado y ranuras de ventilación para un resguardo seguro en comercios, talleres y oficinas.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/viewer3d/Locker_6_Puertas_Candado_GBL_close_empty_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/viewer3d/Locker_6_Puertas_Candado_GBL_open_full_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery2d/candado-6puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery2d/candado-6puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery2d/candado-6puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery2d/candado-6puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery2d/candado-6puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery2d/candado-6puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery2d/candado-6puertas7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery-real/candado-6puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery-real/candado-6puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery-real/candado-6puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery-real/candado-6puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery-real/candado-6puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery-real/candado-6puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-6-puertas/gallery-real/candado-6puertas7.png'
        ],
        specs: [
            { label: 'Medidas (Frente × Fondo × Altura)', value: '1070 × 400 × 1800 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'lockers-con-candado-9-puertas',
        familyId: 'lockers',
        subfamilyId: 'lockers-con-candado',
        name: 'Cancel Con Candado De 9 Puertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery-real/candado-9puertas2.png',
        desc: 'Cancel metálico de nueve compartimentos individuales fabricado en acero de alta resistencia con sistema de cierre para candado. Su distribución modular permite atender a un mayor número de usuarios en áreas reducidas, siendo ideal para guardar bolsos, dispositivos y pertenencias personales en supermercados, instituciones educativas y centros comerciales.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/viewer3d/Locker_9_Puertas_Candado_GBL_close_empty_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/viewer3d/Locker_9_Puertas_Candado_GBL_open_full_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery2d/candado-9puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery2d/candado-9puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery2d/candado-9puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery2d/candado-9puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery2d/candado-9puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery2d/candado-9puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery2d/candado-9puertas7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery-real/candado-9puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery-real/candado-9puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery-real/candado-9puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery-real/candado-9puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery-real/candado-9puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery-real/candado-9puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-9-puertas/gallery-real/candado-9puertas7.png'
        ],
        specs: [
            { label: 'Medidas (Frente × Fondo × Altura)', value: '1070 × 400 × 1800 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'locker-con-candado-12-puertas',
        familyId: 'lockers',
        subfamilyId: 'lockers-con-candado',
        name: 'Cancel Con Candado De 12 Puertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery-real/candado-12puertas1.png',
        desc: 'Cancel metálico de alta densidad con doce compartimentos independientes fabricado en acero de alta resistencia. Optimiza al máximo el espacio disponible para el resguardo organizado de objetos personales mediante cierre portacandado, brindando una solución robusta, ventilada y funcional para personal operativo de alto flujo en plantas industriales, comercios y corporativos.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/viewer3d/Locker_12_Puertas_Candado_GBL_close_empty_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/viewer3d/Locker_12_Puertas_Candado_GBL_open_full_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery2d/candado-12puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery2d/candado-12puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery2d/candado-12puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery2d/candado-12puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery2d/candado-12puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery2d/candado-12puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery2d/candado-12puertas7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery-real/candado-12puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery-real/candado-12puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery-real/candado-12puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery-real/candado-12puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery-real/candado-12puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery-real/candado-12puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-candado-12-puertas/gallery-real/candado-12puertas7.png'
        ],
        specs: [
            { label: 'Medidas (Frente × Fondo × Altura)', value: '1420 × 400 × 1800 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'lockers-con-cerradura-4-puertas',
        familyId: 'lockers',
        subfamilyId: 'lockers-con-cerradura',
        name: 'Cancel Con Cerradura De 4 Puertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery-real/cerradura-4puertas2.png',
        desc: 'Cancel metálico fabricado en acero de alta resistencia con cuatro compartimentos amplios e individuales equipados con cerradura independiente con llave. Su mayor altura interior permite resguardar mochilas, cascos, indumentaria y equipos de trabajo de gran volumen con acceso controlado, brindando máxima durabilidad y seguridad en plantas industriales, oficinas y centros operativos.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/viewer3d/Locker_4_Puertas_Cerradura_close_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/viewer3d/Locker_4_Puertas_Cerradura_open_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery2d/cerradura-4puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery2d/cerradura-4puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery2d/cerradura-4puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery2d/cerradura-4puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery2d/cerradura-4puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery2d/cerradura-4puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery2d/cerradura-4puertas7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery-real/cerradura-4puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery-real/cerradura-4puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery-real/cerradura-4puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery-real/cerradura-4puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery-real/cerradura-4puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery-real/cerradura-4puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-4-puertas/gallery-real/cerradura-4puertas7.png'
        ],
        specs: [
            { label: 'Medidas (Frente × Fondo × Altura)', value: '720 × 400 × 1800 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'lockers-con-cerradura-6-puertas',
        familyId: 'lockers',
        subfamilyId: 'lockers-con-cerradura',
        name: 'Cancel Con Cerradura De 6 Puertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery-real/cerradura-6puertas5.png',
        desc: 'Cancel metálico estructurado en acero de alta resistencia con seis compartimentos abatibles independientes y sistema de cierre mediante cerradura con llave. Diseñado para ofrecer un equilibrio óptimo entre capacidad de almacenamiento y aprovechamiento del espacio en vestidores y salas de personal, incorpora ventilación integrada para un resguardo práctico y seguro en comercios, talleres y corporativos.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/viewer3d/Locker_6_Puertas_Cerradura_close_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/viewer3d/Locker_6_Puertas_Cerradura_open_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery2d/cerradura-6puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery2d/cerradura-6puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery2d/cerradura-6puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery2d/cerradura-6puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery2d/cerradura-6puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery2d/cerradura-6puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery2d/cerradura-6puertas7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery-real/cerradura-6puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery-real/cerradura-6puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery-real/cerradura-6puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery-real/cerradura-6puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery-real/cerradura-6puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery-real/cerradura-6puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-6-puertas/gallery-real/cerradura-6puertas7.png'
        ],
        specs: [
            { label: 'Medidas (Frente × Fondo × Altura)', value: '1070 × 400 × 1800 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'lockers-con-cerradura-9-puertas',
        familyId: 'lockers',
        subfamilyId: 'lockers-con-cerradura',
        name: 'Cancel Con Cerradura De 9 Puertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery-real/cerradura-9puertas1.png',
        desc: 'Cancel metálico de nueve compartimentos individuales fabricado en acero de alta resistencia con cerradura con llave en cada puerta. Su configuración modular permite dar cobertura a un mayor número de usuarios en áreas compactas, siendo ideal para guardar bolsos, dispositivos y artículos personales con total privacidad en supermercados, instituciones educativas y centros administrativos.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/viewer3d/Locker_9_Puertas_Cerradura_close_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/viewer3d/Locker_9_Puertas_Cerradura_open_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery2d/cerradura-9puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery2d/cerradura-9puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery2d/cerradura-9puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery2d/cerradura-9puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery2d/cerradura-9puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery2d/cerradura-9puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery2d/cerradura-9puertas7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery-real/cerradura-9puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery-real/cerradura-9puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery-real/cerradura-9puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery-real/cerradura-9puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery-real/cerradura-9puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery-real/cerradura-9puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-9-puertas/gallery-real/cerradura-9puertas7.png'
        ],
        specs: [
            { label: 'Medidas (Frente × Fondo × Altura)', value: '1070 × 400 × 1800 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'locker-con-cerradura-12-puertas',
        familyId: 'lockers',
        subfamilyId: 'lockers-con-cerradura',
        name: 'Cancel Con Cerradura De 12 Puertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery-real/cerradura-12puertas1.png',
        desc: 'Cancel metálico de alta densidad con doce compartimentos independientes fabricado en acero de alta resistencia y sistema de cierre mediante cerradura con llave. Maximiza la capacidad de resguardo por metro cuadrado para el almacenamiento organizado de objetos personales, ofreciendo una solución robusta, ventilada y segura para personal de alto flujo en industrias, comercios y empresas.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/viewer3d/Locker_12_Puertas_Cerradura_close_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/viewer3d/Locker_12_Puertas_Cerradura_open_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery2d/cerradura-12puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery2d/cerradura-12puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery2d/cerradura-12puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery2d/cerradura-12puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery2d/cerradura-12puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery2d/cerradura-12puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery2d/cerradura-12puertas7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery-real/cerradura-12puertas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery-real/cerradura-12puertas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery-real/cerradura-12puertas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery-real/cerradura-12puertas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery-real/cerradura-12puertas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery-real/cerradura-12puertas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/locker-cerradura-12-puertas/gallery-real/cerradura-12puertas7.png'
        ],
        specs: [
            { label: 'Medidas (Frente × Fondo × Altura)', value: '1420 × 400 × 1800 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'caja-tipo-c-perfil-plastico',
        familyId: 'cajas-de-pago',
        subfamilyId: 'caja-tipo-c',
        name: 'Caja Tipo C Con Perfil Plastico',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery-real/C2.png',
        desc: 'Caja de pago tipo C, fabricada con acero de alta resistencia y equipada con protecciones plásticas que reducen el impacto y el desgaste en zonas de contacto, garantizando mayor seguridad, durabilidad y funcionalidad en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/viewer3d/Caja_de_pago_tipo_c_plastica_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/viewer3d/Caja_de_pago_tipo_c_plastica_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery2d/C1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery2d/C2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery2d/C3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery2d/C4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery2d/C5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery2d/C6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery2d/C7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery-real/C1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery-real/C2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery-real/C3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery-real/C4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery-real/C5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery-real/C6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-plastico/gallery-real/C7.png'
        ],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '2000, 2400 [mm]' },
            { label: 'Fondo', value: '1160 [mm]' },
            { label: 'Altura', value: '900 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ],
        specTables: [
            {
                title: 'Medidas Generales Disponibles (Frente × Fondo × Altura)',
                columns: ['Frente [mm]', 'Fondo [mm]', 'Altura [mm]'],
                rows: [
                    ['2000', '1160', '900'],
                    ['2400', '1160', '900']
                ]
            }
        ]
    },
    {
        id: 'caja-tipo-c-perfil-acero-inoxidable',
        familyId: 'cajas-de-pago',
        subfamilyId: 'caja-tipo-c',
        name: 'Caja Tipo C Con Perfil De Acero Inoxidable',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery-real/C2.png',
        desc: 'Caja de pago tipo C, fabricada con acero de alta resistencia y equipada con protecciones de acero inoxidable, que ofrecen mayor durabilidad, protección contra el desgaste y un acabado moderno. Su diseño ergonómico y funcional optimiza el espacio de trabajo, facilita la atención al cliente y garantiza eficiencia en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/viewer3d/Caja_de_pago_tipo_C_inox_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/viewer3d/Caja_de_pago_tipo_C_inox_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery2d/C1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery2d/C2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery2d/C3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery2d/C4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery2d/C5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery2d/C6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery2d/C7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery-real/C1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery-real/C2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery-real/C3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery-real/C4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery-real/C5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery-real/C6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-c-acero/gallery-real/C7.png'
        ],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '2000, 2400 [mm]' },
            { label: 'Fondo', value: '1160 [mm]' },
            { label: 'Altura', value: '900 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ],
        specTables: [
            {
                title: 'Medidas Generales Disponibles (Frente × Fondo × Altura)',
                columns: ['Frente [mm]', 'Fondo [mm]', 'Altura [mm]'],
                rows: [
                    ['2000', '1160', '900'],
                    ['2400', '1160', '900']
                ]
            }
        ]
    },
    {
        id: 'caja-tipo-l-perfil-plastico',
        familyId: 'cajas-de-pago',
        subfamilyId: 'caja-tipo-l',
        name: 'Caja Tipo L Con Perfil Plástico',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery-real/L2.png',
        desc: 'Caja de pago tipo L, fabricada con acero de alta resistencia y equipada con protecciones plásticas que reducen el impacto y el desgaste en zonas de contacto, garantizando mayor seguridad, durabilidad y funcionalidad en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/viewer3d/Caja_de_pago_tipo_L_plastica_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/viewer3d/Caja_de_pago_tipo_L_plastica_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery2d/L1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery2d/L2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery2d/L3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery2d/L4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery2d/L5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery2d/L6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery2d/L7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery-real/L1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery-real/L2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery-real/L3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery-real/L4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery-real/L5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery-real/L6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-plastico/gallery-real/L7.png'
        ],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '1300, 1500, 1800 [mm]' },
            { label: 'Fondo', value: '1160 [mm]' },
            { label: 'Altura', value: '900 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ],
        specTables: [
            {
                title: 'Medidas Generales Disponibles (Frente × Fondo × Altura)',
                columns: ['Frente [mm]', 'Fondo [mm]', 'Altura [mm]'],
                rows: [
                    ['1300', '1160', '900'],
                    ['1500', '1160', '900'],
                    ['1800', '1160', '900']
                ]
            }
        ]
    },
    {
        id: 'caja-tipo-l-acero-inoxidable',
        familyId: 'cajas-de-pago',
        subfamilyId: 'caja-tipo-l',
        name: 'Caja Tipo L Con Perfil De Acero Inoxidable',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery-real/L3.png',
        desc: 'Caja de pago tipo L, fabricada con acero de alta resistencia y equipada con protecciones de acero inoxidable, que ofrecen mayor durabilidad, protección contra el desgaste y un acabado moderno. Su diseño ergonómico y funcional optimiza el espacio de trabajo, facilita la atención al cliente y garantiza eficiencia en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/viewer3d/Caja_de_pago_tipo_L_inox_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/viewer3d/Caja_de_pago_tipo_L_inox_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery2d/L1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery2d/L2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery2d/L3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery2d/L4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery2d/L5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery2d/L6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery2d/L7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery-real/L1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery-real/L2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery-real/L3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery-real/L4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery-real/L5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery-real/L6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/caja-tipo-l-acero/gallery-real/L7.png'
        ],
        specs: [
            { label: 'Medidas Disponibles de Frente', value: '1300, 1500, 1800 [mm]' },
            { label: 'Fondo', value: '1160 [mm]' },
            { label: 'Altura', value: '900 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ],
        specTables: [
            {
                title: 'Medidas Generales Disponibles (Frente × Fondo × Altura)',
                columns: ['Frente [mm]', 'Fondo [mm]', 'Altura [mm]'],
                rows: [
                    ['1300', '1160', '900'],
                    ['1500', '1160', '900'],
                    ['1800', '1160', '900']
                ]
            }
        ]
    },
    {
        id: 'compuertas-cajas-de-pago',
        familyId: 'cajas-de-pago',
        subfamilyId: 'accesorios-cajas-de-pago',
        name: 'Compuertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/gallery2d/Compuerta_1.png',
        desc: 'Reja metálica retráctil tipo tijera diseñada para cerrar y restringir el acceso en pasillos de caja fuera de horario o durante cambios de turno. Fabricada en acero de alta resistencia, ofrece apertura ágil, plegado compacto y máxima seguridad en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/viewer3d/Compuerta_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/viewer3d/Compuerta_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/gallery2d/Compuerta_1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/gallery2d/Compuerta_2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/gallery2d/Compuerta_3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/gallery2d/Compuerta_4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/gallery2d/Compuerta_5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/gallery2d/Compuerta_6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/compuertas/gallery2d/Compuerta_7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Frente (Puerta Cerrada)', value: '520 [mm]' },
            { label: 'Frente (Puerta Abierta)', value: '1540 [mm]' },
            { label: 'Altura', value: '1070 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'soporte-dual-check-&-key',
        familyId: 'cajas-de-pago',
        subfamilyId: 'accesorios-cajas-de-pago',
        name: 'Soporte Dual Check & Key',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/gallery2d/soporte3.png',
        desc: 'Base metálica ergonómica diseñada para alojar y organizar de forma segura el teclado POS y el lector de cheques o periféricos en la estación de cobro. Su estructura reforzada optimiza el espacio de trabajo del cajero y agiliza la operación diaria.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/viewer3d/Soporte_dual_check_and_key_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/viewer3d/Soporte_dual_check_and_key_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/gallery2d/soporte1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/gallery2d/soporte2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/gallery2d/soporte3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/gallery2d/soporte4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/gallery2d/soporte5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/gallery2d/soporte6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/soporte-dual-check-%26-key/gallery2d/soporte7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Frente', value: '550 [mm]' },
            { label: 'Fondo', value: '220 [mm]' },
            { label: 'Altura', value: '350 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'bloqueo-de-pasillo',
        familyId: 'cajas-de-pago',
        subfamilyId: 'accesorios-cajas-de-pago',
        name: 'Bloqueo de Pasillo',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/gallery2d/bloqueo1.png',
        desc: 'Barrera abatible metálica con señalización preventiva integrada, ideal para delimitar el paso de clientes cuando la estación de cobro se encuentra inactiva. Brinda un cierre rápido, visible y resistente al uso continuo en supermercados y autoservicios',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/viewer3d/Bloqueo_de_pasillo_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/viewer3d/Bloqueo_de_pasillo_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/gallery2d/bloqueo1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/gallery2d/bloqueo2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/gallery2d/bloqueo3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/gallery2d/bloqueo4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/gallery2d/bloqueo5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/gallery2d/bloqueo6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/bloqueo-de-pasillo/gallery2d/bloqueo7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Frente de Apertura 1', value: '500 [mm]' },
            { label: 'Frente de Apertura 2', value: '600 [mm]' },
            { label: 'Altura', value: '280 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'poste-de-numeracion',
        familyId: 'cajas-de-pago',
        subfamilyId: 'accesorios-cajas-de-pago',
        name: 'Poste De Numeración',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/gallery2d/poste7.png',
        desc: 'Señalizador vertical metálico de alta visibilidad que identifica de manera clara cada estación de cobro dentro de la sala de ventas. Su diseño triangular permite lectura desde múltiples ángulos, facilitando el flujo y la orientación de los clientes hacia las cajas disponibles.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/viewer3d/Poste_de_numeracion_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/viewer3d/Poste_de_numeracion_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/gallery2d/poste1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/gallery2d/poste2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/gallery2d/poste3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/gallery2d/poste4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/gallery2d/poste5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/gallery2d/poste6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/poste-de-numeracion/gallery2d/poste7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Frente', value: '300 [mm]' },
            { label: 'Fondo', value: '270 [mm]' },
            { label: 'Altura', value: '2000 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'banda-transportadora',
        familyId: 'cajas-de-pago',
        subfamilyId: 'accesorios-cajas-de-pago',
        name: 'Banda Transportadora',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/gallery2d/banda2.png',
        desc: 'Sistema motorizado de desplazamiento continuo diseñado para acercar los artículos al área de escaneo de forma ágil y sin esfuerzo. Fabricada con materiales resistentes al roce y al uso intensivo, optimiza la velocidad de atención y la ergonomía en cajas de alto flujo.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/viewer3d/Banda_transportadora_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/viewer3d/Banda_transportadora_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/gallery2d/banda1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/gallery2d/banda2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/gallery2d/banda3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/gallery2d/banda4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/gallery2d/banda5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/gallery2d/banda6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/banda-transportadora/gallery2d/banda7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Frente', value: '800 [mm]' },
            { label: 'Fondo', value: '500 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },

    {
        id: 'stand-scanner',
        familyId: 'cajas-de-pago',
        subfamilyId: 'accesorios-cajas-de-pago',
        name: 'Stand Para Scanner',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/gallery2d/stand3.png',
        desc: 'Estructura metálica de encastre diseñada para alojar y fijar lectores de códigos de barras empotrables en la superficie de la caja de pago. Proporciona soporte firme, ventilación adecuada y una integración limpia y segura en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/viewer3d/Stand_para_escaner_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/viewer3d/Stand_para_escaner_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/gallery2d/stand1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/gallery2d/stand2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/gallery2d/stand3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/gallery2d/stand4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/gallery2d/stand5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/gallery2d/stand6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/stand-scanner/gallery2d/stand7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Frente', value: '294 [mm]' },
            { label: 'Fondo', value: '352 [mm]' },
            { label: 'Altura', value: '100 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'gancho-para-fundas',
        familyId: 'cajas-de-pago',
        subfamilyId: 'accesorios-cajas-de-pago',
        name: 'Gancho Para Fundas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/gallery2d/gancho6.png',
        desc: 'Soporte metálico ergonómico pensado para sostener y dispensar fundas de empaque de manera ordenada y accesible para el cajero. Su diseño robusto agiliza el embolsado de mercancía y mantiene despejada la zona de cobro.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/viewer3d/Gancho_para_fundas_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/viewer3d/Gancho_para_fundas_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/gallery2d/gancho1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/gallery2d/gancho2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/gallery2d/gancho3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/gallery2d/gancho4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/gallery2d/gancho5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/gallery2d/gancho6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/gancho-para-fundas/gallery2d/gancho7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Frente', value: '30 [mm]' },
            { label: 'Fondo', value: '60 [mm]' },
            { label: 'Altura', value: '70 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'separador-de-productos',
        familyId: 'cajas-de-pago',
        subfamilyId: 'accesorios-cajas-de-pago',
        name: 'Separador De Productos',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/gallery2d/separador6.png',
        desc: 'Barra divisoria de sección triangular diseñada para delimitar los artículos de cada cliente sobre la banda transportadora o mesa de cobro. Ligera, resistente al impacto y personalizable, evita confusiones durante el registro de compra en supermercados y autoservicios.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/viewer3d/Separador_de_productos_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/viewer3d/Separador_de_productos_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/gallery2d/separador1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/gallery2d/separador2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/gallery2d/separador3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/gallery2d/separador4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/gallery2d/separador5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/gallery2d/separador6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/separador-productos/gallery2d/separador7.png'
        ],
        galleryReal: [],
        specs: []
    },
    {
        id: 'pin-pad',
        familyId: 'cajas-de-pago',
        subfamilyId: 'accesorios-cajas-de-pago',
        name: 'Pin Pad',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/gallery2d/pinpad6.png',
        desc: 'Soporte metálico articulado que sostiene el terminal de pago electrónico a una altura y ángulo cómodos para el cliente. Facilita la lectura de tarjetas o pagos sin contacto de manera segura, protegiendo el equipo y el cableado en el punto de venta.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/viewer3d/Pin_pad_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/viewer3d/Pin_pad_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/gallery2d/pinpad1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/gallery2d/pinpad2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/gallery2d/pinpad3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/gallery2d/pinpad4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/gallery2d/pinpad5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/gallery2d/pinpad6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/accesorios-cajas-de-pago/pin-pad/gallery2d/pinpad7.png'
        ],
        galleryReal: [],
        specs: [
            { label: 'Frente', value: '88 [mm]' },
            { label: 'Fondo', value: '185 [mm]' },
            { label: 'Altura', value: '150 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'fruver-pared',
        familyId: 'fruvers',
        subfamilyId: '',
        name: 'Fruver De Pared',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/gallery-real/pared3.png',
        desc: 'Es una estructura de acero resistente y diseñado para la exhibición y organización de frutas y verduras, optimizando el espacio disponible mediante un sistema vertical con canastas plásticas inclinadas. Su diseño funcional facilita el acceso a los productos, mejora su visibilidad y contribuye a una presentación ordenada, atractiva e higiénica.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/viewer3d/Fruve_Pared_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/viewer3d/Fruve_Pared_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/galery2d/pared1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/galery2d/pared2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/galery2d/pared3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/galery2d/pared4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/galery2d/pared5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/galery2d/pared6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/galery2d/pared7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/gallery-real/pared1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/gallery-real/pared2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/gallery-real/pared3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/gallery-real/pared4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/gallery-real/pared5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/gallery-real/pared6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-pared/gallery-real/pared7.png'
        ],
        specs: [
            { label: 'Frente', value: '2000 [mm]' },
            { label: 'Fondo', value: '500 [mm]' },
            { label: 'Altura', value: '2000 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'fruver-tope',
        familyId: 'fruvers',
        subfamilyId: '',
        name: 'Fruver Tope',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery-real/tope5.png',
        desc: 'Son estructuras metálicas diseñadas para optimizar la exhibición de frutas y verduras en los extremos de los pasillos, maximizando la visibilidad comercial y aprovechando eficientemente el espacio de venta. Su diseño funcional facilita el acceso a los productos, mejora su visibilidad y contribuye a una presentación ordenada, atractiva e higiénica.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/viewer3d/Fruver_Tope_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/viewer3d/Fruver_Tope_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery2d/tope1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery2d/tope2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery2d/tope3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery2d/tope4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery2d/tope5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery2d/tope6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery2d/tope7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery-real/tope1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery-real/tope2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery-real/tope3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery-real/tope4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery-real/tope5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery-real/tope6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-tope/gallery-real/tope7.png'
        ],
        specs: [
            { label: 'Frente', value: '1000 [mm]' },
            { label: 'Fondo', value: '750 [mm]' },
            { label: 'Altura', value: '1345 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'fruver-bilateral',
        familyId: 'fruvers',
        subfamilyId: '',
        name: 'Fruver Bilateral',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery-real/fruver2.png',
        desc: 'Es una estructura de acero resistente y diseñado para la exhibición y organización de frutas y verduras por ambos lados, optimizando el espacio de venta y facilitando el acceso del cliente. Su estructura funcional permite una presentación ordenada, atractiva y eficiente de productos frescos.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/viewer3d/Fruver_Bilateral_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/viewer3d/Fruver_Bilateral_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery2d/bilateral1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery2d/bilateral2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery2d/bilateral3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery2d/bilateral4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery2d/bilateral5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery2d/bilateral6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery2d/bilateral7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery-real/fruver1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery-real/fruver2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery-real/fruver3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery-real/fruver4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery-real/fruver5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery-real/fruver6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/fruver-bilateral/gallery-real/fruver7.png'
        ],
        specs: [
            { label: 'Frente', value: '1340 [mm]' },
            { label: 'Fondo', value: '1200 [mm]' },
            { label: 'Altura', value: '1420 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'vitrina-convexa',
        familyId: 'mobiliario',
        subfamilyId: 'vitrinas',
        name: 'Vitrina Convexa',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery-real/convexa7.png',
        desc: 'Mobiliario comercial diseñado con frente curvo y estructura resistente, ideal para la exhibición y protección de productos. Su diseño ergonómico y elegante optimiza la visibilidad de la mercancía, aportando funcionalidad y estética al espacio comercial.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/viewer3d/Vitrina_Convexa_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/viewer3d/Vitrina_Convexa_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery2d/convexa1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery2d/convexa2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery2d/convexa3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery2d/convexa4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery2d/convexa5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery2d/convexa6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery2d/convexa7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery-real/convexa1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery-real/convexa2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery-real/convexa3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery-real/convexa4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery-real/convexa5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery-real/convexa6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-convexa/gallery-real/convexa7.png'
        ],
        specs: [
            { label: 'Frente', value: '1800 [mm]' },
            { label: 'Fondo', value: '2560 [mm]' },
            { label: 'Altura', value: '1025 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'vitrina-concava',
        familyId: 'mobiliario',
        subfamilyId: 'vitrinas',
        name: 'Vitrina Concava',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery-real/concava4.png',
        desc: 'Mobiliario comercial diseñado con una estructura frontal curva que aporta elegancia, visibilidad y una presentación atractiva de los productos. Fabricada con materiales resistentes y acabados de alta calidad, optimiza la exhibición y mejora la experiencia visual en espacios comerciales.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/viewer3d/Vitrina_concava_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/viewer3d/Vitrina_concava_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery2d/concavo1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery2d/concavo2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery2d/concavo3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery2d/concavo4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery2d/concavo5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery2d/concavo6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery2d/concavo7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery-real/concava1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery-real/concava2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery-real/concava3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery-real/concava4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery-real/concava5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery-real/concava6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/vitrina-concava/gallery-real/concava7.png'
        ],
        specs: [
            { label: 'Frente', value: '3440 [mm]' },
            { label: 'Fondo', value: '1760 [mm]' },
            { label: 'Altura', value: '1025 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
{
        id: 'counters',
        familyId: 'mobiliario',
        subfamilyId: '',
        name: 'Counters',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery-real/counter1.png',
        desc: 'Mobiliario comercial fabricado con materiales resistentes y acabados de alta calidad, diseñado para optimizar la atención al cliente, facilitar las transacciones y proyectar una imagen profesional del negocio. Su estructura funcional combina durabilidad, ergonomía y estética, adaptándose a diferentes espacios comerciales.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/viewer3d/Counter_empty_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/viewer3d/Counter_full_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery2d/counter1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery2d/counter2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery2d/counter3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery2d/counter4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery2d/counter5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery2d/counter6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery2d/counter7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery-real/counter1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery-real/counter2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery-real/counter3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery-real/counter4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery-real/counter5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery-real/counter6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/counters/gallery-real/counter7.png'
        ],
        specs: [
            { label: 'Frente', value: '3000 [mm]' },
            { label: 'Fondo', value: '670 [mm]' },
            { label: 'Altura', value: '1180 [mm]' },
            { label: 'Nota', value: 'Si se requiere de otra medida que no está en la lista se lo puede realizar bajo la supervisión del área de D+D' }
        ]
    },
    {
        id: 'coche-de-supermercado-60-litros',
        familyId: 'coches-de-supermercado',
        subfamilyId: '',
        name: 'Coche De Supermercado',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery-real/metalico6.png',
        desc: 'Los coches metálicos están diseñados para facilitar el traslado de productos durante las compras, ofreciendo una estructura resistente, estable y funcional. Fabricados con materiales metálicos de alta durabilidad, incorporan ruedas de desplazamiento suave y un diseño ergonómico que garantiza comodidad, maniobrabilidad y eficiencia en el uso diario.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/viewer3d/Coche_metalico_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/viewer3d/Coche_metalico_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery2d/metalico1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery2d/metalico2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery2d/metalico3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery2d/metalico4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery2d/metalico5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery2d/metalico6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery2d/metalico7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery-real/metalico1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery-real/metalico2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery-real/metalico3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery-real/metalico4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery-real/metalico5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery-real/metalico6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/coches-metalicos/gallery-real/metalico7.png'
        ],
        specs: []
    },
    {
        id: 'canasta-plastica-con-haladeras',
        familyId: 'coches-de-supermercado',
        subfamilyId: 'canastas-plasticas',
        name: 'Canasta plastica con haladeras',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery-real/haladera7.png',
        desc: 'Las canastas plásticas con haladeras de mano son ideales para la compra de productos. Su diseño ergonómico facilita la manipulación y ofrece practicidad, durabilidad y funcionalidad para comercios y establecimientos comerciales.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/viewer3d/Canasta_plastica_haladeras_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/viewer3d/Canasta_plastica_haladeras_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery2d/haladera1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery2d/haladera2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery2d/haladera3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery2d/haladera4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery2d/haladera5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery2d/haladera6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery2d/haladera7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery-real/haladera1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery-real/haladera2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery-real/haladera3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery-real/haladera4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery-real/haladera5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery-real/haladera6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-haladeras/gallery-real/haladera7.png'
        ],
        specs: []
    },
    {
        id: 'canasta-plastica-con-ruedas',
        familyId: 'coches-de-supermercado',
        subfamilyId: 'canastas-plasticas',
        name: 'Canasta plastica con ruedas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery-real/ruedas2.png',
        desc: 'Las canastas plásticas con ruedas, fabricadas en material resistente y duradero, diseñadas para facilitar el transporte de productos y optimizar la experiencia de compra. Su estructura ergonómica y sistema de movilidad proporcionan practicidad, estabilidad y comodidad en entornos comerciales.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/viewer3d/Canasta_plastica_con_ruedas_GBL_comp.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/viewer3d/Canasta_plastica_con_ruedas_GBL_comp.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery2d/ruedas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery2d/ruedas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery2d/ruedas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery2d/ruedas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery2d/ruedas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery2d/ruedas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery2d/ruedas7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery-real/ruedas1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery-real/ruedas2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery-real/ruedas3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery-real/ruedas4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery-real/ruedas5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery-real/ruedas6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/commercial-products-data/canasta-plastica-ruedas/gallery-real/ruedas7.png'
        ],
        specs: []
    },


];