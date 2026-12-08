const catalogo = {
    productos: [
        {
            id: 0,
            nombre: "Auricular Orejas de gato",
            categoria: "auriculares",
            precio: 49.99,
            stock: 10,
            descripcion: "Auriculares con diseño de orejas de gato, sonido envolvente y micrófono incorporado.",
            imagen: "auri gatito.webp",
            destacado: true
        },
        {
            id: 1,
            nombre: "Cargador Rápido Pro21",
            categoria: "cargadores",
            precio: 29.99,
            stock: 20,
            descripcion: "Cargador rápido con tecnología de carga inteligente, compatible con múltiples dispositivos.",
            imagen: "pro21iph.jpg",
            destacado: true
        },
        {
            id: 2,
            nombre: "Parlante Astronauta",
            categoria: "parlantes",
            precio: 89.99,
            stock: 15,
            descripcion: "Parlante con diseño de astronauta, calidad de sonido superior y conectividad Bluetooth.",
            imagen: "parlante astro.webp",
            destacado: true
        },
        {
            id: 3,
            nombre: "Cable USB 3.1",
            categoria: "cables",
            precio: 49.99,
            stock: 10, 
            descripcion: "Cable de alta velocidad para transferencia de datos y carga rápida. Cable de 2 metros tipo C.",
            imagen: "cable2m.webp",
            destacado: false
        }
    ]
};

// Recibe UN producto y devuelve el HTML de su tarjeta
function crearTarjeta(producto) {
    return `
        <article class="prod-dest">
            <img src="${ubicacionArchivo}assets/img/${producto.imagen}" alt="${producto.nombre}">
            <h4 class="titulo-producto">${producto.nombre}</h4>
            <p>${producto.descripcion}</p>
            <div class="precio">
                <h5>$${producto.precio}</h5>
                <i class="fas fa-cart-plus" data-id="${producto.id}"></i>
            </div>
        </article>
    `;
}

// Recibe una LISTA de productos y los muestra en un contenedor
function mostrarProductos(lista, contenedor) {
    contenedor.innerHTML = lista.map(crearTarjeta).join("");//el join es para unirlos, para que lo devuelva tipo texto separado por comillas, sino que lo devuelve como un string concatenado.
}

// INDEX: solo los destacados
const contenedorDestacados = document.querySelector(".productos-dest-div");

if (contenedorDestacados) {
    const destacados = catalogo.productos.filter(p => p.destacado);
    mostrarProductos(destacados, contenedorDestacados);
}

// PRODUCTOS: cada contenedor muestra los de su categoría
document.querySelectorAll("[data-categoria]").forEach(contenedor => {
    const lista = catalogo.productos.filter(p => p.categoria === contenedor.dataset.categoria);
    mostrarProductos(lista, contenedor);
});