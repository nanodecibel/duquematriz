export interface Product {
  id: string;
  familyId: string;
  subfamilyId?: string; // CAMPO OPCIONAL: Para asociar productos a una subfamilia cuando exista
  name: string;
  image: string; // Imagen principal para el card
  desc: string; 
  
  // --- CAMPOS PARA PRODUCT-DETAIL ---
  
  // Switch de imágenes 3D (o 360°)
  viewer3d?: {
    empty: string; // URL de la versión vacía
    full: string;  // URL de la versión en uso/con carga
  };

  // Carruseles de imágenes
  gallery2d?: string[];    // Array de URLs para modelos/planos
  galleryReal?: string[];  // Array de URLs para fotos reales instaladas

  // Ficha técnica opcional (Solo para algunos productos)
  specs?: {
    label: string;  // Ej: "Altura Máxima"
    value: string;  // Ej: "12 metros"
  }[];

  // Información extendida de producto
  longDesc?: string;
  material?: string;
}

export interface Family {
  id: string;
  name: string;
  icon: string;
}

// INTERFAZ JERÁRQUICA: Soporta subfamilias de nivel 1 y subcategorías multinivel (parentId)
export interface Subfamily {
  id: string;
  familyId: string;
  parentId?: string; // CAMPO OPCIONAL: Si existe, esta subcategoría cuelga de otra subfamilia
  name: string;
  desc: string;
  image: string; // Imagen para la tarjeta horizontal de la subfamilia
}