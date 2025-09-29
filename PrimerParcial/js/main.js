let productosTienda = [
    {id:1, nombre:"arandano", precio:1500, ruta_img:"img/arandano.jpg"},
    {id:2, nombre:"banana", precio:1000, ruta_img:"img/banana.jpg"},
    {id:3, nombre:"frambuesa", precio:4000, ruta_img:"img/frambuesa.png"},
    {id:4, nombre:"frutilla", precio:3000, ruta_img:"img/frutilla.jpg"},
    {id:5, nombre:"kiwi", precio:2000, ruta_img:"img/kiwi.jpg"},
    {id:6, nombre:"mandarina", precio:800, ruta_img:"img/mandarina.jpg"},
    {id:7, nombre:"manzana", precio:1500, ruta_img:"img/manzana.jpg"},
    {id:8, nombre:"naranja", precio:9000, ruta_img:"img/naranja.jpg"},
    {id:9, nombre:"pera", precio:2500, ruta_img:"img/pera.jpg"},
    {id:10, nombre:"anana", precio:3000, ruta_img:"img/anana.jpg"},
    {id:11, nombre:"pomelo-amarillo", precio:2000, ruta_img:"img/pomelo-amarillo.jpg"},
    {id:12, nombre:"pomelo-rojo", precio:2000, ruta_img:"img/pomelo-rojo.jpg"},
    {id:13, nombre:"sandia", precio:9500, ruta_img:"img/sandia.jpg"}
];

let listadoProductos = document.getElementById("listadoProductos");
let barraBusqueda = document.getElementById("barraBusqueda");
let objetosCarrito = document.getElementById("elementos");

let carrito = [];

let nombreAlumnoNav = document.getElementById("nombreAlumnoNav");
let totalCarrito = document.getElementById("totalCarrito");
let contadorCarrito = document.getElementById("contadorCarrito");

// Imprime datos del alumno en consola y en la barra de navegacion 
function imprimirDatosAlumno() {
    const alumno = {
        dni: "46266625",
        nombre: "Emiliano",
        apellido: "Garcia"
    };
    console.log(`Alumno: ${alumno.nombre} ${alumno.apellido} - DNI: ${alumno.dni}`);
    nombreAlumnoNav.textContent = `${alumno.nombre} ${alumno.apellido}`;
}
// Inicializa la app, carga productos, carrito y eventos
function init() {
    imprimirDatosAlumno();
    mostrarProductos(productosTienda);
    cargarCarrito(); 
    actualizarContadorYTotal();

    barraBusqueda.addEventListener("keyup", function() {
        let valor = barraBusqueda.value.trim().toLowerCase();
        let filtrados = productosTienda.filter(p => p.nombre.toLowerCase().includes(valor));
        mostrarProductos(filtrados);
    });

    document.getElementById("ordenNombre").addEventListener("click", function() {
        let copia = [...productosTienda].sort((a, b) => a.nombre.localeCompare(b.nombre));
        mostrarProductos(copia);
    });

    document.getElementById("ordenPrecio").addEventListener("click", function() {
        let copia = [...productosTienda].sort((a, b) => a.precio - b.precio);
        mostrarProductos(copia);
    });

    document.getElementById("vaciarCarrito").addEventListener("click", function() {
        vaciarCarrito();
    });
}

// Muestra los productos en pantalla segun el array recibido

function mostrarProductos(array) {
    let cartaProducto = ""; 
    array.forEach(producto => {
        cartaProducto += `
            <div class="card-producto">
                <img src="${producto.ruta_img}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                <p>$${producto.precio}</p>
                <button onclick="agregarACarrito(${producto.id})">Agregar al carrito</button>
            </div>`;
    });
    listadoProductos.innerHTML = cartaProducto;
}
// Agrega un producto al carrito por su id
function agregarACarrito(id) {
    let productoSeleccionado = productosTienda.find(producto => producto.id === id);
    if (productoSeleccionado) {
        carrito.push(productoSeleccionado);
        mostrarCarrito();
        actualizarContadorYTotal();
        guardarCarrito();
    }
}
// Muestra los productos agregados al carrito
function mostrarCarrito() {
    let cartaCarrito = "";
    carrito.forEach((producto, i) => {
        cartaCarrito += `
            <li>
                <p>${producto.nombre} - $${producto.precio}</p>
                <button onclick="eliminarProducto(${i})">Eliminar</button>
            </li>`;
    });
    objetosCarrito.innerHTML = cartaCarrito;
}
// Elimina un producto del carrito por su indice
function eliminarProducto(indice) {
    carrito.splice(indice, 1); 
    mostrarCarrito();
    actualizarContadorYTotal();
    guardarCarrito();
}
// Actualiza el contador de productos y total del carrito
function actualizarContadorYTotal() {
    let cantidadTotal = 0;
    let total = 0;

    carrito.forEach(item => {
        cantidadTotal++;
        total += item.precio;
    });

    contadorCarrito.textContent = `Carrito: ${cantidadTotal} Productos`;
    totalCarrito.textContent = `Total: $${total}`;


    if (cantidadTotal === 0) {
        objetosCarrito.innerHTML = "";
        localStorage.removeItem("carritoFruteria");
    }
}
// Guarda el carrito en localStorage
function guardarCarrito() {
    localStorage.setItem("carritoFruteria", JSON.stringify(carrito));
}
// Carga el carrito desde localStorage si existe
function cargarCarrito() {
    const carritoGuardado = localStorage.getItem("carritoFruteria");
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        mostrarCarrito();
        actualizarContadorYTotal();
    }
}
// Vacia todo el carrito
function vaciarCarrito() {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
    actualizarContadorYTotal();
}
