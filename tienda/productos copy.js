/* =====================================================================
   CATÁLOGO DE PRODUCTOS - CORAL PRINT
   Para añadir un nuevo producto, copia un bloque { ... }, pégalo al final
   y separa cada bloque con una coma (,).
   ===================================================================== */

const productos = [
    {
        nombre: "Llavero Personalizado",
        precio: 4,
        stock: 12,
        img: "/img/llavero1.jpg",
        etiqueta: "Más vendido",
        descripcion: "Llavero con tu foto favorita a todo color."
    },
    {
        nombre: "Llavero Metálico Premium",
        precio: 6,
        stock: 8,
        img: "/img/llavero2.jpg",
        etiqueta: "Nuevo",
        descripcion: "Acabado metálico elegante y duradero."
    },
    {
        nombre: "Cuadro Decorativo A4",
        precio: 12,
        precioAnterior: 15, // Opcional: muestra precio tachado
        stock: 5,
        img: "/img/cuadro1.jpg",
        etiqueta: "Oferta",
        descripcion: "Impresión HD lista para enmarcar."
    },
    {
        nombre: "Cuadro Decorativo A3",
        precio: 18,
        stock: 0, // Ejemplo de producto agotado
        img: "/img/cuadro2.jpg",
        etiqueta: "Popular",
        descripcion: "Gran formato para destacar tus recuerdos."
    },
    {
        nombre: "Foto Imán",
        precio: 3,
        stock: 20,
        img: "/img/regalo1.jpg",
        etiqueta: "Más vendido",
        descripcion: "Ideal para nevera o superficies metálicas."
    },
    {
        nombre: "Mini Cuadro",
        precio: 7,
        stock: 6,
        img: "/img/regalo2.jpg",
        etiqueta: "Nuevo",
        descripcion: "Detalle perfecto para escritorio o estantería."
    },
    {
        nombre: "Foto en Madera",
        precio: 15,
        stock: 4,
        img: "/img/regalo3.jpg",
        etiqueta: "Premium",
        descripcion: "Acabado rústico y original en madera."
    },
    {
        nombre: "Foto en Acrílico",
        precio: 20,
        precioAnterior: 24, // Opcional: muestra precio tachado
        stock: 3,
        img: "/img/regalo4.jpg",
        etiqueta: "Oferta",
        descripcion: "Efecto brillo profundo y moderno."
    },
    {
        nombre: "Foto en Cristal",
        precio: 25,
        stock: 2,
        img: "/img/regalo5.jpg",
        etiqueta: "Exclusivo",
        descripcion: "Regalo sofisticado de máxima nitidez."
    },
    {
        nombre: "Marco Premium",
        precio: 30,
        stock: 5,
        img: "/img/regalo6.jpg",
        etiqueta: "Nuevo",
        descripcion: "Presentación de lujo para tus mejores fotos."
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