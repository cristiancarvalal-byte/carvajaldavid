// Datos de los productos
const productos = [{
        nombre: "Tacos",
        descripcion: "Corn tortillas, pico de gallo, cilantro chutney, choice of protein (3 tacos)",
        precio: 11.00,
        imagen: Tacos,
    },
    {
        nombre: "//via.placeholder.com/200"
    },
    {
        nombre: "Sweet Potato Fries",
        descripcion: "Sweet potato fries with Maggi Hot & Sweet Tomato Sauce (Gluten Free)",
        precio: 6.00,
        imagen: "https://via.placeholder.com/200"
    },
    {
        nombre: "Holy Moly Fried Ravioli",
        descripcion: "Fried cheese ravioli, tikka masala dip (Vegetarian)",
        precio: 8.00,
        imagen: holy,
    }
];


function cargarProductos() {
    const productosDiv = document.getElementById("//via.placeholder.com/200")
};

// Función para cargar los productos
function cargarProductos() {
    const productosDiv = document.getElementById("productos");
    productosDiv.innerHTML = "";

    productos.forEach(producto => {
        const productoDiv = document.createElement("div");
        productoDiv.classList.add("producto");

        const imagen = document.createElement("img");
        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;

        const nombre = document.createElement("h2");
        nombre.textContent = producto.nombre;

        const descripcion = document.createElement("p");
        descripcion.textContent = producto.descripcion;

        const precio = document.createElement("p");
        precio.textContent = '$${producto.precio}';

        productoDiv.appendChild(imagen);
        productoDiv.appendChild(nombre);
        productoDiv.appendChild(descripcion);
        productoDiv.appendChild(precio);

        productosDiv.appendChild(productoDiv);
    });
}


cargarProductos();


document.getElementById("// Cargar los productos al inicio")
    // cargarProductos();

// Agregar evento al botón de registrarse o iniciar sesión
document.getElementById("sign-up-btn").addEventListener("click", () => {
    alert("Funcionalidad de registro o inicio de sesión");
});


document.getElementById("// Agregar evento al botón del carrito")
document.getElementById("cart-btn").addEventListener("click", () => {
    alert("Funcionalidad del carrito");
});