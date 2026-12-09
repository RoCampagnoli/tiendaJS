const modal = document.querySelector("#modal-pago");
const formPago = document.querySelector("#form-pago");
const mensajeCompra = document.querySelector("#mensaje-compra");

// "Confirmar compra": abre el modal
document.querySelector("#confirmar-carrito").addEventListener("click", () => {
    const vacio = carrito.length === 0;

    formPago.hidden = vacio;   // si está vacío, no muestro los medios de pago
    mensajeCompra.textContent = vacio ? "Tu carrito está vacío." : "";
    document.querySelector("#total-modal").textContent = document.querySelector("#carrito-total").textContent;

    modal.showModal();
});

// "Pagar": termina la compra
formPago.addEventListener("submit", (e) => {
    e.preventDefault();   // para que no se recargue la página

    const pago = document.querySelector('input[name="pago"]:checked').value;
    const total = document.querySelector("#carrito-total").textContent;

    carrito.length = 0;
    actualizarCarrito();

    formPago.reset();
    formPago.hidden = true;
    mensajeCompra.textContent = `¡Gracias por tu compra! Pagaste ${total} con ${pago}.`;
});

// "Cerrar"
document.querySelector("#cerrar-modal").addEventListener("click", () => modal.close());