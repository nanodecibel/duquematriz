export interface SpecItem {
  label: string;
  value: string;
}

export interface SpecTable {
  title: string;       // Ej: "Combinaciones Bandejas y Bases (mm)"
  columns: string[];   // Ej: ["Frente", "Fondo"]
  rows: string[][];    // Ej: [["570", "250"], ["570", "300"], ...]
  note?: string;       // Nota opcional al pie de la tabla
}

export interface Product {
  id: string;
  familyId: string;
  subfamilyId?: string;
  name: string;
  image: string;
  desc: string;

  // --- CAMPOS PARA PRODUCT-DETAIL ---
  viewer3d?: {
    empty: string;
    full: string;
  };

  gallery2d?: string[];
  galleryReal?: string[];

  // Ficha técnica opcional
  specs?: SpecItem[];
  specTables?: SpecTable[]; // NUEVO: Tablas desplegables para combinaciones extensas

  // Información extendida de producto
  longDesc?: string;
  material?: string;
}

export interface Family {
  id: string;
  name: string;
  icon: string;
}

export interface Subfamily {
  id: string;
  familyId: string;
  parentId?: string;
  name: string;
  desc: string;
  image: string;
}