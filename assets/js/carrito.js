
// Al cargar la página: traigo lo guardado, o empiezo con una lista vacía
const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
console.log("Carrito al cargar:", carrito);

// Devuelve cuántas unidades de ese producto hay en el carrito
function cantidadEnCarrito(id) {
    const item = carrito.find(p => p.id === id);
    return item ? item.cantidad : 0;
}

// Agrega UN producto al carrito y lo guarda
function agregarAlCarrito(id) {
    const item = carrito.find(p => p.id === id);

    if (item) {
        item.cantidad++;
    } else {
        carrito.push({ id: id, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();   
    console.log("Carrito:", carrito);
}

// Saca UN producto del carrito y lo guarda
function quitarDelCarrito(id) {
    const posicion = carrito.findIndex(p => p.id === id);
    carrito.splice(posicion, 1);

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
}

// Check si ya está agregado, carrito si no
function actualizarBoton(boton, producto) {
    const icono = boton.querySelector("i");
    const agregado = cantidadEnCarrito(producto.id) > 0;

    icono.className = agregado ? "fas fa-check" : "fas fa-cart-plus";
    boton.classList.toggle("agregado", agregado);
    boton.title = agregado ? "Quitar del carrito" : "Agregar al carrito";

    // ahora solo se bloquea si no hay stock
    boton.disabled = producto.stock === 0 && !agregado;
}

// Le da vida a cada botón de agregar
function activarBotones() {
    const botones = document.querySelectorAll(".btn-agregar");

    botones.forEach(boton => {
        const id = Number(boton.dataset.id);   // con const: cada botón tiene el suyo
        const producto = catalogo.productos.find(p => p.id === id);

        actualizarBoton(boton, producto);        // al cargar la página


         boton.addEventListener("click", () => {
            const cantidad = cantidadEnCarrito(id);

            if (cantidad === 0) {
                agregarAlCarrito(id);        // no estaba: lo agrego
            } else if (cantidad === 1 || confirm(`Tenés ${cantidad} unidades. ¿Querés quitarlas del carrito?`)) {
                quitarDelCarrito(id);        // ya estaba: lo saco
            }

            actualizarBoton(boton, producto);
        });
    });
}

productosListos.then(activarBotones); // Cuando los productos estén listos, activo los botones