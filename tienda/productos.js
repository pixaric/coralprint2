/* =====================================================================
   CATÁLOGO DE PRODUCTOS - CORAL PRINT
   Para añadir un nuevo producto, copia un bloque { ... }, pégalo al final
   y separa cada bloque con una coma (,).
   Usa categoria: "personalizados" o categoria: "no-personalizados"
   ===================================================================== */

const productos = [
    {
        nombre: "Llavero Personalizado Redondo",
        precio: 3,
        stock: 4,
        categoria: "personalizados",
        img: "./img_productos/llavero1.jpg",
        etiqueta: "Más vendido",
        descripcion: "Llavero madera DM3 con tu foto favorita a todo color."
    },
    {
        nombre: "Llavero Personalizado Ovalado",
        precio: 3,
        stock: 4,
        categoria: "personalizados",
        img: "./img_productos/llavero2.jpg",
        etiqueta: "Más vendido",
        descripcion: "Llavero madera DM3 con tu foto favorita a todo color."
    },
    {
        nombre: "Llavero Personalizado Cuadrado",
        precio: 3,
        stock: 12,
        categoria: "personalizados",
        img: "./img_productos/llavero3.jpg",
        etiqueta: "Más vendido",
        descripcion: "Llavero madera DM3 con tu foto favorita a todo color."
    },
    {
        nombre: "Llavero Personalizado Corazón",
        precio: 3,
        stock: 12,
        categoria: "personalizados",
        img: "./img_productos/llavero4.jpg",
        etiqueta: "Más vendido",
        descripcion: "Llavero madera DM3 con tu foto favorita a todo color."
    },
    {
        nombre: "Llavero Personalizado Corazón Doble",
        precio: 5,
        stock: 12,
        categoria: "personalizados",
        img: "./img_productos/llavero5.jpg",
        etiqueta: "Más vendido",
        descripcion: "Llavero madera DM3 con tu foto favorita a todo color."
    },
    {
        nombre: "Llavero Metálico Premium",
        precio: 6,
        stock: 8,
        categoria: "personalizados",
        img: "/img/llavero2.jpg",
        etiqueta: "Nuevo",
        descripcion: "Acabado metálico elegante y duradero."
    },
    {
        nombre: "Cuadro Decorativo A4",
        precio: 12,
        precioAnterior: 15, // Opcional: muestra precio tachado
        stock: 5,
        categoria: "personalizados",
        img: "/img/cuadro1.jpg",
        etiqueta: "Oferta",
        descripcion: "Impresión HD lista para enmarcar."
    },
    {
        nombre: "Cuadro Decorativo A3",
        precio: 18,
        stock: 0, // Ejemplo de producto agotado
        categoria: "personalizados",
        img: "/img/cuadro2.jpg",
        etiqueta: "Popular",
        descripcion: "Gran formato para destacar tus recuerdos."
    },
    {
        nombre: "Foto Imán",
        precio: 3,
        stock: 20,
        categoria: "personalizados",
        img: "/img/regalo1.jpg",
        etiqueta: "Más vendido",
        descripcion: "Ideal para nevera o superficies metálicas."
    },
    {
        nombre: "Mini Cuadro",
        precio: 7,
        stock: 6,
        categoria: "personalizados",
        img: "/img/regalo2.jpg",
        etiqueta: "Nuevo",
        descripcion: "Detalle perfecto para escritorio o estantería."
    },
    {
        nombre: "Foto en Madera",
        precio: 15,
        stock: 4,
        categoria: "personalizados",
        img: "/img/regalo3.jpg",
        etiqueta: "Premium",
        descripcion: "Acabado rústico y original en madera."
    },
    {
        nombre: "Foto en Acrílico",
        precio: 20,
        precioAnterior: 24, // Opcional: muestra precio tachado
        stock: 3,
        categoria: "personalizados",
        img: "/img/regalo4.jpg",
        etiqueta: "Oferta",
        descripcion: "Efecto brillo profundo y moderno."
    },
    {
        nombre: "Foto en Cristal",
        precio: 25,
        stock: 2,
        categoria: "personalizados",
        img: "/img/regalo5.jpg",
        etiqueta: "Exclusivo",
        descripcion: "Regalo sofisticado de máxima nitidez."
    },
    {
        nombre: "Marco Premium",
        precio: 30,
        stock: 5,
        categoria: "personalizados",
        img: "/img/regalo6.jpg",
        etiqueta: "Nuevo",
        descripcion: "Presentación de lujo para tus mejores fotos."
    },
    // --- PRODUCTOS NO PERSONALIZABLES ---
    {
        nombre: "Portarretrato 10x15",
        precio: 6.50,
        stock: 10,
        categoria: "no-personalizados",
        img: "/img/portarretrato.jpg",
        etiqueta: "Nuevo",
        descripcion: "Marco clásico listo para colocar tu foto 10x15."
    },
    {
        nombre: "Pack 50 Hojas Papel Fotográfico A4",
        precio: 14,
        stock: 7,
        categoria: "no-personalizados",
        img: "/img/papel_foto.jpg",
        etiqueta: "Oferta",
        descripcion: "Papel brillante de alta calidad 200g a granel."
    },
    {
        nombre: "Memoria USB 32GB",
        precio: 8,
        stock: 15,
        categoria: "no-personalizados",
        img: "/img/usb32.jpg",
        etiqueta: "Más vendido",
        descripcion: "Ideal para guardar tus fotos y documentos."
    }
];

/* =====================================================================
   CÓDIGOS DE DESCUENTO (CUPONES)
   tipo: 'porcentaje' (ej. 10 = 10%) o 'fijo' (ej. 5 = 5€)
   minimo: compra mínima en € necesaria para aplicar el cupón
   ===================================================================== */
const cupones = {
    "CORAL10": { tipo: "porcentaje", valor: 10, minimo: 0, descripcion: "10% de descuento" },
    "BIENVENIDO": { tipo: "porcentaje", valor: 15, minimo: 15, descripcion: "15% dto. (mín. 15€)" },
    "SANISIDRO5": { tipo: "fijo", valor: 5, minimo: 25, descripcion: "5€ de descuento (mín. 25€)" }
};