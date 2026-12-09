const catalogo = { productos: [] };   // se llena con la API o con el JSON
function crearTarjeta(producto) {
     // si la imagen es un link la uso tal cual, si no, le agrego la carpeta
    const imagen = producto.imagen.startsWith("http")
        ? producto.imagen
        : `${ubicacionArchivo}assets/img/${producto.imagen}`;
    return `
        <article class="prod-dest">
            <a href="#" class="ver-detalle" data-id="${producto.id}" title="Ver detalle">

            <img src="${imagen}" alt="${producto.nombre}" loading="lazy">
            <h4 class="titulo-producto">${producto.nombre}</h4>
                 <p>${producto.descripcion}</p>
         </a>        
            ${producto.stock === 0 ? `<p class="sin-stock">(Sin stock)</p>` : ""}

            <div class="precio">
                <h5>$${producto.precio}</h5>
                
                <button class="btn-agregar" data-id="${producto.id}"><i class="fas fa-cart-plus"></i></button>
            </div>
        </article>
    `;
}

// Recibe una LISTA de productos y los muestra en un contenedor
function mostrarProductos(lista, contenedor) {
    contenedor.innerHTML = lista.map(crearTarjeta).join("");//el join es para unirlos, para que lo devuelva tipo texto separado por comillas, sino que lo devuelve como un string concatenado.
}


// PASO 4: dibuja las tarjetas en la página
function dibujarTarjetas() {
     // si no llegó ningún producto, aviso y termino
    if (catalogo.productos.length === 0) {
        const contenedor = document.querySelector(".productos-dest-div, .productos-todos");

        if (contenedor) {
            contenedor.innerHTML = `<p class="mensaje-error"> <i class="fas fa-exclamation-triangle"></i> No pudimos cargar los productos. Intentá de nuevo más tarde.</p>`;
        }
        return;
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
}
// PASOS 2 y 3: intenta traer el JSON
const URL_API = "https://6b18c569024dcaf4a4c177e7.mockapi.io/api/js1/productos";
const URL_JSON = `${ubicacionArchivo}assets/data/productos.json`;

// Pide los productos a una dirección
async function pedirProductos(url) {
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
        throw new Error("No se pudieron traer los productos");
    }

    return await respuesta.json();
}
// Primero intenta con la API; si falla, con el JSON local

async function cargarProductos() {
     // muestro el mensaje mientras espero
    const contenedor = document.querySelector(".productos-dest-div, .productos-todos");
    if (contenedor) {
        contenedor.insertAdjacentHTML("afterbegin", `<p class="mensaje-carga"><i class="fas fa-spinner fa-spin"></i> Cargando productos...</p>`);
    }

    try {
        catalogo.productos = await pedirProductos(URL_API);

    } catch (error) {
        console.warn("Falló la API, uso el JSON local:", error);
        try {
            catalogo.productos = await pedirProductos(URL_JSON);
        } catch (error) {
            console.error("Tampoco se pudo leer el JSON:", error);
        }
    }
     // ya llegó (o falló): saco el mensaje
    const mensajeCarga = document.querySelector(".mensaje-carga");
    if (mensajeCarga) {
        mensajeCarga.remove();
    }
        dibujarTarjetas();   // con lo que haya: el JSON o el catálogo

}

const productosListos = cargarProductos();




