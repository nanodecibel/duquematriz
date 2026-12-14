import { Family, Product } from './product.model';

export const INDUSTRIAL_FAMILIES: Family[] = [
  { id: 'rack-selectivo-pesado', name: 'Rack Selectivo Pesado', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-selectivo-pesado.png' },
  { id: 'rack-selectivo-liviano', name: 'Rack Selectivo Liviano', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-selectiuvo-liviano.png' },
  { id: 'rack-drive-in', name: 'Rack Drive In', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-drive-in.png' },
  { id: 'rack-dinamico', name: 'Rack Dinámico', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-dinamico.png' },
  { id: 'rack-cantilever', name: 'Rack Cantiléver', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-cantilever.png' },
  { id: 'rack-automatizado', name: 'Rack Automatizado', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/rack-automatizado.png' },
  { id: 'estanterias-metalicas', name: 'Estanterías Metálicas', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/estanterias-metalicas.png' },
  { id: 'mezanine-entrepisos', name: 'Mezanine y Entrepisos', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/mezanine-entrepisos.png' },
  { id: 'estaciones-trabajo', name: 'Estaciones de Trabajo', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/estaciones-de-trabajo.png' },
  { id: 'accesorios', name: 'Accesorios', icon: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/family-nav/accesorios.png' }
];

export const INDUSTRIAL_PRODUCTS: Product[] = [
    // ESTANTERÍAS METÁLICAS
    {
        id: 'estanteria-estandar',
        familyId: 'estanterias-metalicas',
        name: 'Estantería Metálica Estándar',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria7.png',
        desc: 'Estructuras de acero de alta resistencia para organización industrial. Versátiles, duraderas y diseñadas para soportar cargas pesadas con total seguridad.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria9.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria8.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria20.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria19.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria17.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria16.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria15.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery2d/estanteria14.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/estanter%C3%ADas-metalicas/gallery-real/estanteria8.png'
        ],
        specs: [
            { label: 'Medidas en frentes de entrepaño', value: '600, 800, 900, 1000, 1120 [mm]' },
            { label: 'Medidas de fondos de entrepaño', value: '250, 300, 400, 500, 600 [mm]' },
            { label: 'Medidas de altura del parante', value: '1800, 2000, 2200, 2400, 3000 [mm]' },
            { label: 'Material', value: 'Acero, Aluminio / Pintura Electrostática' },
            { label: 'Nota', value: 'Si requiere una medida no listada, se la fabrica bajo supervisión del area D+D' }

        ]
    },

    // RACK SELECTIVO
    {
        id: 'selectivo-liviano',
        familyId: 'rack-selectivo-liviano',
        name: 'Rack Selectivo Liviano',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery-real/rack-liviano7.jpg',
        desc: 'Sistema de acero con niveles ajustables para cargas ligeras y medianas. Optimiza el picking manual de cajas y contenedores con alta eficiencia operativa',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery2d/rack-liviano1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery2d/rack-liviano2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery2d/rack-liviano3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery2d/rack-liviano4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery2d/rack-liviano5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery2d/rack-liviano6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery2d/rack-liviano7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery2d/rack-liviano8.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery-real/rack-liviano1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery-real/rack-liviano2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery-real/rack-liviano3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery-real/rack-liviano4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery-real/rack-liviano5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery-real/rack-liviano6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery-real/rack-liviano7.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-liviano/gallery-real/rack-liviano8.jpg'

        ],
        specs: [
            { label: 'Medidas entre vigas', value: '1200, 1800, 2000, 2200, 2400 [mm]' },
            { label: 'Medidas de altura escalerillas', value: '2000, 3000, 4000, 5000, 6000 [mm]' },
            { label: 'Medidas de fondo de escalerillas', value: '300, 400, 500, 600, 800 [mm]' },
            { label: 'Carga máxima por nivel', value: '500 [kg]' },
            { label: 'Nota', value: 'Si requiere una medida no listada, se la fabrica bajo supervisión del area D+D' }
        ]
    },
    {
        id: 'selectivo-pesado',
        familyId: 'rack-selectivo-pesado',
        name: 'Rack Selectivo Pesado',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery-real/rack-pesado3.jpg',
        desc: 'Sistema de acero para carga pesada y pallets con acceso directo total. Solución de alta densidad y niveles regulables para el control logístico eficiente',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery2d/rack-pesado1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery2d/rack-pesado2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery2d/rack-pesado3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery2d/rack-pesado4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery2d/rack-pesado5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery2d/rack-pesado6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery2d/rack-pesado7.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery-real/rack-pesado1.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery-real/rack-pesado2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery-real/rack-pesado3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery-real/rack-pesado4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery-real/rack-pesado5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery-real/rack-pesado6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-selectivo-pesado/gallery-real/rack-pesado7.jpg'
        ],
        specs: [ 
            { label: 'Medidas entre vigas', value: '1200, 1800, 2000, 2200, 2400, 2700, 3000[mm]' },
            { label: 'Medidas de altura escalerillas', value: '2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 11000 [mm]' },
            { label: 'Medidas de fondo de escalerillas', value: '600, 800, 900, 1000, 1100 [mm]' },
            { label: 'Carga máxima por nivel', value: '2000 [kg]' },
            { label: 'Nota', value: 'Si requiere una medida no listada, se la fabrica bajo supervisión del area D+D' }
        ]
    },

    // RACK DRIVE IN
    {
        id: 'drive-in',
        familyId: 'rack-drive-in',
        name: 'Rack Drive In',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery-real/rack-drive-in8.jpg',
        desc: 'Almacenamiento compacto de alta densidad para pallets homogéneos. Maximiza el volumen de la bodega permitiendo el ingreso de montacargas a calles interiores.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery2d/rack-drive-in1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery2d/rack-drive-in2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery2d/rack-drive-in3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery2d/rack-drive-in4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery2d/rack-drive-in5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery2d/rack-drive-in6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery2d/rack-drive-in7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery2d/rack-drive-in8.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery-real/rack-drive-in1.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery-real/rack-drive-in2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery-real/rack-drive-in3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery-real/rack-drive-in4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery-real/rack-drive-in5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery-real/rack-drive-in6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery-real/rack-drive-in7.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-drive-in/gallery-real/rack-drive-in8.jpg'
        ]
    },

    // RACK CANTILEVER

    {
        id: 'cantilever-horizontal',
        familyId: 'rack-cantilever',
        name: 'Cantiléver Horizontal',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery-real/cantilever-horizontal6.jpg',
        desc: 'Estructura de brazos voladizos diseñada para cargas largas como tuberías o madera. Permite acceso frontal libre para optimizar la logística de materiales irregulares.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/viewer3d/full_web.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery2d/rack-cantilever-horizontal1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery2d/rack-cantilever-horizontal2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery2d/rack-cantilever-horizontal3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery2d/rack-cantilever-horizontal4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery2d/rack-cantilever-horizontal5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery2d/rack-cantilever-horizontal6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery2d/rack-cantilever-horizontal7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery2d/rack-cantilever-horizontal8.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery-real/cantilever-horizontal1.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery-real/cantilever-horizontal2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery-real/cantilever-horizontal3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery-real/cantilever-horizontal4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery-real/cantilever-horizontal5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-horizontal/gallery-real/cantilever-horizontal6.jpg'
        ]
    },
    {
        id: 'cantilever-vertical',
        familyId: 'rack-cantilever',
        name: 'Cantiléver Vertical',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery-real/cantilever-vertical1.png',
        desc: 'Organización eficiente de perfiles y cargas largas en posición vertical. Maximiza el espacio en altura y facilita el orden mediante ménsulas de alta estabilidad.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery2d/cantilever-vertical1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery2d/cantilever-vertical2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery2d/cantilever-vertical3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery2d/cantilever-vertical4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery2d/cantilever-vertical5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery2d/cantilever-vertical6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery2d/cantilever-vertical7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery2d/cantilever-vertical8.png'
        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery-real/cantilever-vertical1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery-real/cantilever-vertical2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery-real/cantilever-vertical3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery-real/cantilever-vertical4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery-real/cantilever-vertical5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery-real/cantilever-vertical6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery-real/cantilever-vertical7.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-cantilever-vertical/gallery-real/cantilever-vertical8.jpg'
        ]
    },


    // RACK DINÁMICO
    {
        id: 'rack-de-flujo',
        familyId: 'rack-dinamico',
        name: 'Rack de Flujo',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery-real/de-flujo1.jpg',
        desc: 'Sistema dinámico por gravedad con rotación FIFO. Sus rodillos automatizan la carga, ideal para alta rotación o productos con caducidad.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery2d/de-flujo1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery2d/de-flujo2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery2d/de-flujo3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery2d/de-flujo4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery2d/de-flujo5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery2d/de-flujo6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery2d/de-flujo7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery2d/de-flujo8.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery-real/de-flujo1.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery-real/de-flujo2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery-real/de-flujo3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery-real/de-flujo4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery-real/de-flujo5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery-real/de-flujo6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery-real/de-flujo7.jpg', 
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-de-flujo/gallery-real/de-flujo8.jpg' 
            
        ]
    },
        {
        id: 'rack-push-back',
        familyId: 'rack-dinamico',
        name: 'Rack Push Back',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery-real/push-back1.png',
        desc: 'Almacenamiento de alta densidad bajo sistema LIFO. Utiliza carros telescópicos para empujar la carga, maximizando el espacio con un solo pasillo de acceso.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery2d/push-back1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery2d/push-back2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery2d/push-back3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery2d/push-back4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery2d/push-back5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery2d/push-back6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery2d/push-back7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery2d/push-back8.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery-real/push-back1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery-real/push-back2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery-real/push-back3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery-real/push-back4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery-real/push-back5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery-real/push-back6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery-real/push-back7.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-push-back/gallery-real/push-back8.jpg'
        ]
    },

        // RACK AUTOMATIZADO
    {
        id: 'rack-shuttle',
        familyId: 'rack-automatizado',
        name: 'Rack Shuttle',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery-real/shuttle1.png',
        desc: 'Sistema de alta densidad con carro satélite. Automatiza la carga y elimina el ingreso de montacargas, maximizando velocidad y seguridad operativa.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery2d/shuttle1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery2d/shuttle2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery2d/shuttle3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery2d/shuttle4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery2d/shuttle5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery2d/shuttle6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery2d/shuttle7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery2d/shuttle8.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery-real/shuttle1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery-real/shuttle2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery-real/shuttle3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery-real/shuttle4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery-real/shuttle5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery-real/shuttle6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-shuttle/gallery-real/shuttle7.png'
            
        ]
    },

        // MEZANINE Y ENTREPISOS
    {
        id: 'rack-mezanine',
        familyId: 'mezanine-entrepisos',
        name: 'Rack Mezanine',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery-real/mezanine1.png',
        desc: 'Estructura de niveles intermedios para duplicar el área útil. Maximiza la superficie disponible sin necesidad de realizar costosas construcciones civiles.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery2d/mezanine1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery2d/mezanine2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery2d/mezanine3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery2d/mezanine4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery2d/mezanine5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery2d/mezanine6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery2d/mezanine7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery2d/mezanine8.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery-real/mezanine1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery-real/mezanine2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery-real/mezanine3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery-real/mezanine4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery-real/mezanine5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery-real/mezanine6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-mezanine/gallery-real/mezanine7.png'
            
        ]
    },
        {
        id: 'rack-con-pasillos-elevados',
        familyId: 'mezanine-entrepisos',
        name: 'Rack Con Pasillos Elevados',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery-real/pasillos5.jpg',
        desc: 'Configuración de alta densidad con pasillos integrados. Optimiza el picking manual en altura y aprovecha el volumen vertical con acceso directo a múltiples niveles.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery2d/pasillos1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery2d/pasillos2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery2d/pasillos3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery2d/pasillos4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery2d/pasillos5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery2d/pasillos6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery2d/pasillos7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery2d/pasillos8.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery-real/pasillos1.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery-real/pasillos2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery-real/pasillos3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery-real/pasillos4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery-real/pasillos5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery-real/pasillos6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery-real/pasillos7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/rack-con-pasillos-elevados/gallery-real/pasillos8.jpg'
            
        ]
    },

        // ESTACIONES DE TRABAJO
    {
        id: 'mesa-modular',
        familyId: 'estaciones-trabajo',
        name: 'Mesa Modular',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery-real/mesa1.png',
        desc: 'Estación ajustable para talleres o laboratorios. Su diseño ergonómico optimiza la productividad y el flujo operativo compartido.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery2d/mesa1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery2d/mesa2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery2d/mesa3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery2d/mesa4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery2d/mesa5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery2d/mesa6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery2d/mesa7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery-real/mesa1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery-real/mesa2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery-real/mesa3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery-real/mesa4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery-real/mesa5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mesa-modular/gallery-real/mesa6.png'
            
        ]
    },
        {
        id: 'Armario-para-herramientas',
        familyId: 'estaciones-trabajo',
        name: 'Armario para herramientas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery-real/armario1.png',
        desc: 'Solución técnica de acero para organizar equipos industriales. Facilita el control de inventario y protege herramientas en entornos exigentes de fábricas y almacenes.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/viewer3d/full.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery2d/armario1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery2d/armario2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery2d/armario3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery2d/armario4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery2d/armario5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery2d/armario6.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery-real/armario1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery-real/armario2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery-real/armario3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery-real/armario4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery-real/armario5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/armario-para-herramientas/gallery-real/armario6.png'
            
        ]
    },

            // ACCESORIOS
    {
        id: 'tableros-de-madera',
        familyId: 'accesorios',
        name: 'Tableros de Madera',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery-real/madera7.jpg',
        desc: 'Superficies resistentes para mercancía no paletizada. Convierten racks en estantes versátiles para picking manual o productos irregulares.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery2d/madera1.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery2d/madera2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery2d/madera3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery2d/madera4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery2d/madera5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery2d/madera6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery2d/madera7.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery2d/madera8.jpg'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery-real/madera1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery-real/madera2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery-real/madera3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery-real/madera4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery-real/madera5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery-real/madera6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/tableros-de-madera/gallery-real/madera7.jpg'

        ]
    },
        {
        id: 'protector-lateral',
        familyId: 'accesorios',
        name: 'Protector Lateral',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery-real/lateral3.jpg',
        desc: 'Barrera de acero contra impactos de montacargas. Protege la estructura del rack y garantiza seguridad en pasillos de alto tráfico.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery2d/protector-lateral1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery2d/protector-lateral2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery2d/protector-lateral3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery2d/protector-lateral4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery2d/protector-lateral5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery2d/protector-lateral6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery2d/protector-lateral7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery-real/lateral1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery-real/lateral2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery-real/lateral3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery-real/lateral4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery-real/lateral5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery-real/lateral6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-lateral/gallery-real/lateral7.jpg'
            
        ]
    },
     {
        id: 'protector-frontal-f1',
        familyId: 'accesorios',
        name: 'Protector Frontal F1',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery-real/f1-2.png',
        desc: 'Blindaje de acero para bases de columnas contra colisiones de montacargas. Garantiza la estabilidad del rack y previene paros operativos por daños estructurales.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery2d/f1-1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery2d/f1-2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery2d/f1-3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery2d/f1-4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery2d/f1-5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery2d/f1-6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery2d/f1-7.png'


        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery-real/f1-1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery-real/f1-2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery-real/f1-3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery-real/f1-4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery-real/f1-5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery-real/f1-6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f1/gallery-real/f1-7.png'

        ]
    },
        {
        id: 'protector-frontal-f2',
        familyId: 'accesorios',
        name: 'Protector Frontal F2',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery-real/f2-1.png',
        desc: 'Protege las bases contra impactos de maquinaria pesada. Su estructura de acero minimiza riesgos de colapso y blinda columnas en zonas de carga constante.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery2d/f2-1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery2d/f2-2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery2d/f2-3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery2d/f2-4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery2d/f2-5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery2d/f2-6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery2d/f2-7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery-real/f2-1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery-real/f2-2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f2/gallery-real/f2-3.png'

        ]
    },
        {
        id: 'protector-frontal-f3',
        familyId: 'accesorios',
        name: 'Protector Frontal F3',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery-real/f3-3.jpg',
        desc: 'Blindaje para columnas en tráfico pesado. Absorbe impactos críticos, asegura estabilidad y minimiza costos de mantenimiento.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery2d/f3-1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery2d/f3-2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery2d/f3-3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery2d/f3-4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery2d/f3-5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery2d/f3-6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery2d/f3-7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery-real/f3-1.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery-real/f3-2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery-real/f3-3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery-real/f3-4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery-real/f3-5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-frontal-f3/gallery-real/f3-6.png'
            
        ]
    },
        {
        id: 'protector-esquinero',
        familyId: 'accesorios',
        name: 'Protector Esquinero',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery-real/esquinero1.png',
        desc: 'Refuerzo de seguridad de alta visibilidad diseñado para proteger las esquinas exteriores de los racks contra golpes de maquinaria.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery2d/esquinero1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery2d/esquinero2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery2d/esquinero3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery2d/esquinero4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery2d/esquinero5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery2d/esquinero6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery2d/esquinero7.png'


        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery-real/esquinero1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery-real/esquinero2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/protector-esquinero/gallery-real/esquinero3.jpg'
            
        ]
    },
        {
        id: 'paleteras',
        familyId: 'accesorios',
        name: 'Paleteras',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery-real/paletera3.png',
        desc: 'Equipo hidráulico para mover pallets a nivel de suelo. Su diseño permite manipular cargas pesadas con mínimo esfuerzo, optimizando el traslado y la eficiencia logística.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery2d/paletera1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery2d/paletera2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery2d/paletera3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery2d/paletera4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery2d/paletera5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery2d/paletera6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery2d/paletera7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery2d/paletera8.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery-real/paletera1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery-real/paletera2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/paleteras/gallery-real/paletera3.png',
            
        ]
    },
        {
        id: 'mallas-metalicas',
        familyId: 'accesorios',
        name: 'Mallas Metálicas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery-real/malla1.png',
        desc: 'Superficies resistentes para niveles de carga ventilados. Permiten el paso de luz y agua para sistemas contra incendios, facilitando el almacenaje de cajas o productos diversos.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery2d/malla1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery2d/malla2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery2d/malla3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery2d/malla4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery2d/malla5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery2d/malla6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery2d/malla7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery-real/malla1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery-real/malla2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery-real/malla3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery-real/malla4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery-real/malla5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery-real/malla6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/mallas-metalicas/gallery-real/malla7.png'
            
        ]
    },
        {
        id: 'grada-corta',
        familyId: 'accesorios',
        name: 'Grada Corta',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery-real/grada-corta1.jpg',
        desc: 'Escalera industrial móvil con ruedas diseñada para facilitar el acceso seguro a niveles intermedios de estanterías y zonas de picking manual.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery2d/corta1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery2d/corta2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery2d/corta3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery2d/corta4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery2d/corta5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery2d/corta6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery2d/corta7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery-real/grada-corta1.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery-real/grada-corta2.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery-real/grada-corta3.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery-real/grada-corta4.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery-real/grada-corta5.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery-real/grada-corta6.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-corta/gallery-real/grada-corta7.jpg'

        ]
    },
        {
        id: 'grada-alta',
        familyId: 'accesorios',
        name: 'Grada Alta',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery-real/alta1.png',
        desc: 'Escalera de gran alcance con ruedas y bloqueo para niveles elevados. Permite realizar picking y mantenimiento en altura con máxima estabilidad.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery2d/alta1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery2d/alta2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery2d/alta3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery2d/alta4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery2d/alta5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery2d/alta6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery2d/alta7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery-real/alta1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery-real/alta2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery-real/alta3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery-real/alta4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery-real/alta5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery-real/alta6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/grada-alta/gallery-real/alta7.png'
            
        ]
    },
        {
        id: 'durmiente-a',
        familyId: 'accesorios',
        name: 'Durmiente A',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery-real/durmiente-a2.png',
        desc: 'Travesaño de acero diseñado para conectar y rigidizar los parantes del rack mediante un sistema de fijación atornillado.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery2d/durmiente-a1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery2d/durmiente-a2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery2d/durmiente-a3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery2d/durmiente-a4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery2d/durmiente-a5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery2d/durmiente-a6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery2d/durmiente-a7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery-real/durmiente-a1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-a/gallery-real/durmiente-a2.png'
            
        ]
    },
        {
        id: 'durmiente-b',
        familyId: 'accesorios',
        name: 'Durmiente B',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery-real/durmiente-b1.png',
        desc: 'Componente de acero para unir y rigidizar parantes mediante pernos de alta resistencia. Asegura la alineación y estabilidad del sistema de almacenamiento.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery2d/durmiente-b1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery2d/durmiente-b2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery2d/durmiente-b3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery2d/durmiente-b4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery2d/durmiente-b5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery2d/durmiente-b6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery2d/durmiente-b7.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery2d/durmiente-b8.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery-real/durmiente-b1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-b/gallery-real/durmiente-b2.png'
            
        ]
    },
        {
        id: 'durmiente-c',
        familyId: 'accesorios',
        name: 'Durmiente C',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery-real/durmiente-c2.png',
        desc: 'Componente de acero diseñado para instalarse transversalmente sobre los durmientes base, creando una superficie de apoyo adicional para mercancía de dimensiones irregulares.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery2d/durmiente-c1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery2d/durmiente-c2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery2d/durmiente-c3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery2d/durmiente-c4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery2d/durmiente-c5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery2d/durmiente-c6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery2d/durmiente-c7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery-real/durmiente-c1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/durmiente-c/gallery-real/durmiente-c2.png'

        ]
    },
        {
        id: 'compuertas',
        familyId: 'accesorios',
        name: 'Compuertas',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery-real/compuerta1.jpg',
        desc: 'Puerta de malla metálica diseñada para restringir el acceso y resguardar la mercancía en niveles específicos del rack.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/viewer3d/empty-opt.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery2d/compuerta1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery2d/compuerta2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery2d/compuerta3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery2d/compuerta4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery2d/compuerta5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery2d/compuerta6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery2d/compuerta7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery-real/compuerta1.jpg',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery-real/compuerta2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery-real/compuerta3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery-real/compuerta4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery-real/compuerta5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery-real/compuerta6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/compuertas/gallery-real/compuerta7.jpg'
            
        ]
    },
        {
        id: 'coche-industrial',
        familyId: 'accesorios',
        name: 'Coche Industrial',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery-real/coche1.png',
        desc: 'Unidad móvil ligera diseñada para la organización y transporte eficiente de herramientas y materiales dentro del recinto.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/viewer3d/full-opt.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery2d/coche1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery2d/coche2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery2d/coche3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery2d/coche4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery2d/coche5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery2d/coche6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery2d/coche7.png'


        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery-real/coche1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery-real/coche2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/coche-industrial/gallery-real/coche3.png'
        ]
    },
        {
        id: 'bandeja-metalica',
        familyId: 'accesorios',
        name: 'Bandeja Metálica',
        image: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery-real/bandeja1.png',
        desc: 'Superficie de acero resistente para niveles de carga lisos y duraderos. Facilita la limpieza y proporciona apoyo estable, optimizando la higiene y seguridad.',
        viewer3d: {
            empty: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/viewer3d/empty.glb',
            full: 'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/viewer3d/empty.glb'
        },
        gallery2d: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery2d/bandeja1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery2d/bandeja2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery2d/bandeja3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery2d/bandeja4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery2d/bandeja5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery2d/bandeja6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery2d/bandeja7.png'

        ],
        galleryReal: [
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery-real/bandeja1.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery-real/bandeja2.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery-real/bandeja3.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery-real/bandeja4.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery-real/bandeja5.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery-real/bandeja6.png',
            'https://pub-168658b1fbd0424e835e65976bacc5b5.r2.dev/products/products-data/accesorios/bandeja-metalica/gallery-real/bandeja7.png'

        ]
    },

];