// Creo el modal, vacío. Así no repito el HTML en cada página
document.body.insertAdjacentHTML("beforeend", `<dialog class="modal-detalle" aria-label="Detalle del producto"></dialog>`);
const modalDetalle = document.querySelector(".modal-detalle");

// Llena el modal con los datos de UN producto
function mostrarDetalle(producto, imagen) {
    modalDetalle.innerHTML = `
        <button type="button" class="btn-cerrar" aria-label="Cerrar"><i class="fas fa-times"></i></button>
        <div class="detalle">
            <img src="${imagen}" alt="${producto.nombre}">
            <div class="detalle-info">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <p>Stock disponible: ${producto.stock}</p>
                <p class="detalle-precio">$${producto.precio.toFixed(2)}</p>
            </div>
        </div>
    `;

    modalDetalle.querySelector(".btn-cerrar").addEventListener("click", () => modalDetalle.close());
}

// Clic en la foto, el título o la descripción

document.addEventListener("click", (e) => {
    const link = e.target.closest(".ver-detalle");
    if (!link) return;   // tocó otra cosa: no hago nada

    e.preventDefault();  // que el link no suba la página

    const producto = catalogo.productos.find(p => p.id === Number(link.dataset.id));
     const imagen = link.querySelector("img").src;   // la misma foto de la tarjeta

    mostrarDetalle(producto, imagen);
    modalDetalle.showModal();
});