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
function crearTarjeta(producto) {
     // si la imagen es un link la uso tal cual, si no, le agrego la carpeta
    const imagen = producto.imagen.startsWith("http")
        ? producto.imagen
        : `${ubicacionArchivo}assets/img/${producto.imagen}`;
    return `
        <article class="prod-dest">
            <img src="${imagen}" alt="${producto.nombre}">
            <h4 class="titulo-producto">${producto.nombre}</h4>
                 <p>${producto.descripcion}</p>
            ${producto.stock === 0 ? `<p class="sin-stock">(Sin stock)</p>` : ""}
            <div class="precio">
            <div class="precio">
                <h5>$${producto.precio}</h5>
        <button class="btn-agregar" data-id="${producto.id}"><i class="fas fa-cart-plus"></i></button>            </div>
        </article>
    `;
}

// Recibe una LISTA de productos y los muestra en un contenedor
function mostrarProductos(lista, contenedor) {
    contenedor.innerHTML = lista.map(crearTarjeta).join("");//el join es para unirlos, para que lo devuelva tipo texto separado por comillas, sino que lo devuelve como un string concatenado.
}


// PASO 4: dibuja las tarjetas en la página
function dibujarTarjetas() {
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
}
// PASOS 2 y 3: intenta traer el JSON

async function cargarProductos() {
    try {
        const respuesta = await fetch(`${ubicacionArchivo}assets/data/productos.json`);

        if (!respuesta.ok) {
            throw new Error("No se encontró el archivo ");
        }
        catalogo.productos = await respuesta.json();   // llegó: reemplazo el catálogo

    } catch (error) {
        console.error("No cargó el JSON, uso el catálogo:", error);
    }
        dibujarTarjetas();   // con lo que haya: el JSON o el catálogo

}

const productosListos = cargarProductos();




