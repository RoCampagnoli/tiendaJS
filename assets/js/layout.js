const ubicacionArchivo= window.location.pathname.includes("/pages/") ? "../" : "./";


document.querySelector(".header").innerHTML=`

 <img src="${ubicacionArchivo}assets/img/logo.png" class="logo" alt="Logo">
       <div class="titulo-header">
            <h1>Tienda JS</h1>
            <p>Tu tienda de electrónica</p>
       </div>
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
            <li><a href="${ubicacionArchivo}pages/carrito.html"><i class="fas fa-shopping-cart"></i> <p>Carrito</p></a></li>
        </ul>
        `;

document.querySelector(".footer").innerHTML = `
    <div class="footer-content">
        <section id="contacto" class="contacto">
            <h4><a href="${ubicacionArchivo}pages/contacto.html"><i class="fas fa-envelope"></i> Contactate con nosotros</a></h4>
            <h5>Nuestras redes</h5>
            <div class="social-icons">
                <i class="fab fa-facebook"></i>
                <i class="fab fa-instagram"></i>
                <i class="fab fa-linkedin"></i>
                <i class="fab fa-telegram"></i>
            </div>
        </section>
    </div>
    <div class="footer-home">
        <ul class="lista-menu-ppal">
            <li><a href="${ubicacionArchivo}index.html"><i class="fas fa-home"></i> Inicio</a></li>
            <li><a href="${ubicacionArchivo}pages/productos.html"><i class="fas fa-store"></i> Productos</a></li>
            <li><a href="${ubicacionArchivo}index.html#resenia"><i class="fas fa-comment"></i> Reseñas</a></li>
            <li><a href="${ubicacionArchivo}pages/contacto.html"><i class="fas fa-envelope"></i> Contacto</a></li>
            <li><a href="${ubicacionArchivo}pages/carrito.html"><i class="fas fa-shopping-cart"></i> Carrito</a></li>
        </ul>
    </div>
`;