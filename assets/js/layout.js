const ubicacionArchivo= window.location.pathname.includes("/pages/") ? "../" : "./";

// Si una imagen no carga, pongo la de default
document.addEventListener("error", (e) => {
    const imagen = e.target;

    if (imagen.tagName === "IMG" && !imagen.dataset.fallo) {
        imagen.dataset.fallo = "si";   // la marco, para no repetir sin fin si también falla la default
        imagen.src = `${ubicacionArchivo}assets/img/default.png`;
    }
}, true);

document.querySelector(".header").innerHTML=`

 <img src="${ubicacionArchivo}assets/img/logo.png" class="logo" alt="Logo">
       <div class="titulo-header">
            <h1>Tienda JS</h1>
            <p>Tu tienda de electrónica</p>
       </div>
       <button class="btn-tema"><i class="fas fa-circle-half-stroke"></i></button>
       `;

document.querySelector(".nav-menu-ppal").innerHTML=`
<ul class="lista-menu-ppal">
            <li><a href="${ubicacionArchivo}index.html"><i class="fas fa-home"></i>
                 <p>Inicio</p>
                </a>
            </li>
            <li><a href="${ubicacionArchivo}index.html#destacados"><i class="fas fa-star"></i> 
                <p>Destacados</p>
            </a>
            </li>

            <li><a href="${ubicacionArchivo}pages/productos.html"><i class="fas fa-store"></i> <p>Productos</p></a></li>
            <li><a href="${ubicacionArchivo}index.html#resenia"><i class="fas fa-comment"></i> <p>Reseñas</p></a></li>
            <li><a href="${ubicacionArchivo}pages/contacto.html"><i class="fas fa-envelope"></i> <p>Contacto</p></a></li>
<li>
    <a href="${ubicacionArchivo}pages/carrito.html">
        <span class="icono-carrito">
            <i class="fas fa-shopping-cart"></i>
            <span class="contador-carrito">0</span>
        </span>
        <p>Mi Carrito</p>
    </a>
</li>        </ul>
        `;

document.querySelector(".footer").innerHTML = `
    <div class="footer-content">
        <section id="contacto" class="contacto">
            <h4><a href="${ubicacionArchivo}pages/contacto.html"><i class="fas fa-envelope"></i> Contactate con nosotros</a></h4>
            <div class="redes-footer">
                <h5>Nuestras redes</h5>
                <div class="social-icons">
                    <i class="fab fa-facebook"></i>
                    <i class="fab fa-instagram"></i>
                    <i class="fab fa-linkedin"></i>
                    <i class="fab fa-telegram"></i>
                </div>
            </div>
        </section>
    </div>
    <div class="footer-home">
        <ul class="lista-menu-ppal">
            <li><a href="${ubicacionArchivo}index.html" aria-label="Inicio"><i class="fas fa-home"></i> <span>Inicio</span></a></li>
            <li><a href="${ubicacionArchivo}pages/productos.html" aria-label="Productos"><i class="fas fa-store"></i> <span>Productos</span></a></li>
            <li><a href="${ubicacionArchivo}index.html#resenia" aria-label="Reseñas"><i class="fas fa-comment"></i> <span>Reseñas</span></a></li>
            <li><a href="${ubicacionArchivo}pages/carrito.html" aria-label="Carrito"><i class="fas fa-shopping-cart"></i> <span>Carrito</span></a></li>
        </ul>
    </div>
`;

const raiz = document.documentElement; // la etiqueta <html>

// Al cargar: si había guardado el claro, lo aplico
if (localStorage.getItem("tema") === "claro") {
    raiz.classList.add("modo-claro");
}

// Al hacer clic: cambio el tema y lo guardo
document.querySelector(".btn-tema").addEventListener("click", () => {
    const esClaro = raiz.classList.toggle("modo-claro");
    localStorage.setItem("tema", esClaro ? "claro" : "oscuro");
});

// Muestra cuántos productos hay en el carrito
function actualizarContador() {
    const guardado = JSON.parse(localStorage.getItem("carrito")) || [];
    let total = 0;

    for (const item of guardado) {
        total += item.cantidad;
    }

    document.querySelector(".contador-carrito").textContent = total;
}

actualizarContador();   // al cargar la página