// Muestra solo una categoría (o todas)
function filtrarCategoria(categoria) {
    document.querySelectorAll(".productos-todos [data-categoria]").forEach(contenedor => {
        const mostrar = categoria === "todos" || categoria === contenedor.dataset.categoria;
        contenedor.parentElement.hidden = !mostrar;   // oculta la sección, con su título
    });
}

// Menú de categorías (solo existe en productos.html)
const btnCategorias = document.querySelector(".btn-categorias");

if (btnCategorias) {
    const listaCategorias = document.querySelector(".lista-menu-lateral");

    // hamburguesa: abre o cierra
    btnCategorias.addEventListener("click", () => {
        const abierto = listaCategorias.classList.toggle("abierto");
        btnCategorias.setAttribute("aria-expanded", abierto);
    });

    // clic en una categoría: filtra
    listaCategorias.addEventListener("click", (e) => {
        const link = e.target.closest("a");
        if (!link) return;

        e.preventDefault();   // que no salte como un link común

        // "#cables" → "cables"
        filtrarCategoria(link.getAttribute("href").replace("#", ""));

        // marco la categoría elegida
        listaCategorias.querySelector(".activa").classList.remove("activa");
        link.classList.add("activa");

        // cierro el menú y subo al principio
        listaCategorias.classList.remove("abierto");
        btnCategorias.setAttribute("aria-expanded", false);
        document.querySelector(".main").scrollIntoView();
    });
}