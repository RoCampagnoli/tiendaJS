// Recibe UN item del carrito y devuelve su fila
function crearFila(item) {
    // el item solo tiene id y cantidad, lo demás lo busco en el catálogo
    const producto = catalogo.productos.find(p => p.id === item.id);
    const subtotal = producto.precio * item.cantidad;

     const imagen = producto.imagen.startsWith("http")
        ? producto.imagen
        : `${ubicacionArchivo}assets/img/${producto.imagen}`;

    return `
        <tr>
                        
            <td><img src="${imagen}" alt="${producto.nombre}" class="prod-tabla-img" loading="lazy"></td>
            
            <td>${producto.nombre}</td>
            <td>$${producto.precio.toFixed(2)}</td>
             <td>
                <div class="cantidad">
                    <button class="btn-restar" data-id="${producto.id}" ${item.cantidad <= 1 ? "disabled" : ""}><i class="fas fa-minus"></i></button>
                    <span>${item.cantidad}</span>
                    <button class="btn-sumar" data-id="${producto.id}" ${item.cantidad >= producto.stock ? "disabled" : ""}><i class="fas fa-plus"></i></button>
                </div>
            </td>
            <td>$${subtotal.toFixed(2)}</td>
            <td>
                <button class="btn-borrar-prod" data-id="${producto.id}"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `;
}

// Muestra todas las filas y calcula el total
function mostrarCarrito() {

    // si el JSON cargó, están todos; si falló, solo los de mi catálogo
    const items = carrito.filter(item => catalogo.productos.some(p => p.id === item.id));

document.querySelector("#carrito-cuerpo").innerHTML = items.map(crearFila).join("");
// si no hay nada, aviso
    if (items.length === 0) {
        document.querySelector("#carrito-cuerpo").innerHTML = `
            <tr class="fila-vacia">
                <td colspan="6">Tu carrito está vacío. <a href="productos.html">Ver productos</a></td>
            </tr>
        `;
    }
    let total = 0;

    for (const item of items) {
        const producto = catalogo.productos.find(p => p.id === item.id);
        total += producto.precio * item.cantidad;
    }

    document.querySelector("#carrito-total").textContent = `$${total.toFixed(2)}`;
    // si no hay productos, bloqueo los dos botones
    const vacio = carrito.length === 0;
    document.querySelector("#vaciar-carrito").disabled = vacio;
    document.querySelector("#confirmar-carrito").disabled = vacio;
}

// Espero a que lleguen los productos y recién ahí muestro la tabla
productosListos.then(mostrarCarrito);

// Guarda los cambios y vuelve a dibujar la tabla
function actualizarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
        actualizarContador();   
    mostrarCarrito();
}

// Suma o resta: cambio es 1 o -1
function cambiarCantidad(id, cambio) {
    const item = carrito.find(p => p.id === id);
    item.cantidad += cambio;
    actualizarCarrito();
}

// Saca UN producto
function borrarProducto(id) {
    const posicion = carrito.findIndex(p => p.id === id);
    carrito.splice(posicion, 1);   // desde esa posición, borra 1
    actualizarCarrito();
}

// Saca TODOS
function vaciarCarrito() {
    if (confirm("¿Seguro que querés vaciar el carrito?")) {
        carrito.length = 0;
        actualizarCarrito();
    }
}


// Clics en los botones de la tabla
document.querySelector("#carrito-cuerpo").addEventListener("click", (e) => {
    const boton = e.target.closest("button");
    if (!boton) return;   // no tocó un botón: no hago nada

    const id = Number(boton.dataset.id);

    if (boton.classList.contains("btn-sumar")) cambiarCantidad(id, 1);
    if (boton.classList.contains("btn-restar")) cambiarCantidad(id, -1);
    if (boton.classList.contains("btn-borrar-prod")) borrarProducto(id);
});

// Clic en "Vaciar carrito"
document.querySelector("#vaciar-carrito").addEventListener("click", vaciarCarrito);