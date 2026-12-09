# 🛒 Tienda JS - E-commerce

Proyecto final desarrollado para el curso de **Front-End JS** de **Talento Tech**.

Tienda JS es una aplicación web de comercio electrónico (e-commerce) interactiva y moderna, diseñada para ofrecer una experiencia de usuario fluida y atractiva en la compra de productos tecnológicos.

🔗 **[Ver el sitio online](https://rocampagnoli.github.io/tiendaJS/)**

---

## 🚀 Características principales

### 🛍️ Productos

- **Catálogo dinámico:** los productos se cargan con `fetch` desde una API REST y se muestran en tarjetas (en caso de que la API no responda, cuenta con un archivo JSON de respaldo).
- **Productos destacados:** la página de inicio muestra una selección del catálogo.
- **Filtro por categoría:** auriculares, cargadores, cables, parlantes, celulares, notebooks, tablets y accesorios.
- **Detalle del producto:** al tocar la imagen, el título o la descripción se abre una ventana con toda la información.
- **Control de stock:** no se puede agregar un producto sin stock ni superar la cantidad disponible.

### 🛒 Carrito de compras

- **Agregar y quitar** productos desde las tarjetas.
- **Contador dinámico** en el menú.
- **Edición del carrito:** sumar o restar cantidades, eliminar un producto o vaciar todo.
- **Cálculo automático** de subtotales y total.
- **Persistencia:** el carrito se guarda en `localStorage`.
- **Simulación de compra:** ventana para elegir el medio de pago y confirmar.

### 🎨 Diseño y experiencia

- **Modo claro y oscuro:** la preferencia del usuario queda guardada.
- **Diseño responsivo:** adaptable a celulares, tablets y computadoras.
- **Menú hamburguesa** de categorías en celulares.
- **Reseñas de clientes** en la página de inicio.
- **Formulario de contacto** con validación de datos, conectado a Formspree.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| **HTML5** | Estructura semántica de las páginas |
| **CSS3** | Flexbox, Grid, variables, media queries y diseño responsivo |
| **JavaScript (ES6+)** | Manipulación del DOM, eventos, `fetch`, `async/await` y `localStorage` |
| **MockAPI** | API REST con los datos de los productos |
| **JSON** | Respaldo de los datos de los productos |
| **Formspree** | Envío del formulario de contacto |
| **Font Awesome** | Íconos |
| **Google Fonts** | Tipografías |
| **Git y GitHub** | Control de versiones |
| **GitHub Pages** | Publicación del sitio |

---

## 📦 Sobre los datos de los productos

Los productos se obtienen de una **API REST propia**, creada con [MockAPI](https://mockapi.io/), y se consumen con `fetch` y `async/await`. La armé porque no encontré una API pública en español con productos de electrónica.

Parte de las imágenes, los precios y el stock se tomaron de [DummyJSON](https://dummyjson.com/).

### ¿Qué pasa si algo falla?

1. Si la API no responde, los productos se cargan desde un **JSON local** (`assets/data/productos.json`).
2. Si tampoco se puede leer el JSON, se muestra un **mensaje de error**.
3. Si una imagen no carga, se muestra una **imagen por defecto**.

---

## 📂 Estructura del proyecto

```
tiendaJS/
├── assets/
│   ├── css/                    # Estilos
│   │   ├── variables.css       # Colores, fuentes y modo claro
│   │   ├── style.css           # Estilos generales
│   │   ├── producto.css        # Página de productos
│   │   ├── carrito.css         # Página del carrito
│   │   ├── contacto.css        # Página de contacto
│   │   ├── detalle.css         # Ventana de detalle del producto
│   │   └── modalPago.css       # Ventana de pago
│   ├── data/
│   │   └── productos.json      # Datos de los productos (Respaldo)
│   ├── img/                    # Imágenes
│   └── js/                     # Lógica
│       ├── layout.js           # Header, menú, footer, tema y contador
│       ├── productos.js        # Carga y muestra de productos
│       ├── menuBurger.js       # Menú y filtro de categorías
│       ├── detalle.js          # Ventana de detalle del producto
│       ├── carrito.js          # Agregar y quitar productos
│       ├── tabla-carrito.js    # Tabla del carrito
│       └── modalPago.js        # Simulación de compra
├── pages/                      # Vistas secundarias
│   ├── productos.html
│   ├── carrito.html
│   └── contacto.html
├── index.html                  # Página principal
└── README.md
```

---

## 💻 Instalación y ejecución local

1. **Clona el repositorio:**

   ```bash
   git clone https://github.com/RoCampagnoli/tiendaJS.git
   ```

2. **Abre la carpeta** del proyecto en tu editor de código (por ejemplo, Visual Studio Code).

3. **Ejecuta con Live Server:**
   - Instala la extensión **Live Server** en VS Code.
   - Haz clic derecho sobre `index.html` y selecciona **"Open with Live Server"**.

> ⚠️ Es necesario usar un servidor local: si se abre el archivo con doble clic, el navegador bloquea la carga del JSON.

---

## 👩‍💻 Autora

**Rocio Campagnoli** - Estudiante de Talento Tech

---

## 📝 Licencia

Este proyecto se desarrolló con fines educativos en el marco del programa Talento Tech.