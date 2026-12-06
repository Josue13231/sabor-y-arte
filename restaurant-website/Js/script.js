
// Seleccionar el botón del menú
const menuToggle = document.getElementById("menu-toggle");

// Seleccionar la navegación
const navbar = document.getElementById("navbar");

// Escuchar el clic del usuario
menuToggle.addEventListener("click", function() {

    // Activar o desactivar el menú
    navbar.classList.toggle("active");

    // Comprobar si el menú está abierto
    const abierto = navbar.classList.contains("active");

    // Actualizar el estado accesible del botón
    menuToggle.setAttribute("aria-expanded", abierto);

    // Cambiar el icono
    menuToggle.textContent = abierto ? "✕" : "☰";

});

/* =================================
   PEDIDOS POR WHATSAPP
================================= */

// Número de WhatsApp del restaurante
const telefonoRestaurante = "51987654321";

// Función para realizar pedidos
function pedirWhatsApp(nombrePlato) {

    // Crear el mensaje
    const mensaje = `Hola, estoy interesado en pedir ${nombrePlato}. ¿Me pueden brindar información?`;

    // Convertir el mensaje a formato URL
    const mensajeCodificado = encodeURIComponent(mensaje);

    // Crear el enlace de WhatsApp
    const enlace = `https://wa.me/${telefonoRestaurante}?text=${mensajeCodificado}`;

    // Abrir WhatsApp
    window.open(enlace, "_blank");

}

/* =================================
   SISTEMA DE RESERVACIONES
================================= */

// Obtener el formulario
const reservationForm = document.getElementById(
    "reservation-form"
);

// Obtener el campo de fecha
const fechaInput = document.getElementById("fecha");

// Evitar seleccionar fechas anteriores a hoy
const hoy = new Date();

const fechaActual =
    hoy.getFullYear() + "-" +
    String(hoy.getMonth() + 1).padStart(2, "0") + "-" +
    String(hoy.getDate()).padStart(2, "0");

fechaInput.min = fechaActual;

// Escuchar el envío del formulario
reservationForm.addEventListener("submit", function(event) {

    // Evitar que la página se recargue
    event.preventDefault();

    // Obtener los datos
    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    const personas = document.getElementById("personas").value;

    // Crear el mensaje
    const mensaje =
        `Hola, deseo solicitar una reservación en Sabor & Arte.

Nombre: ${nombre}
Teléfono: ${telefono}
Fecha: ${fecha}
Hora: ${hora}
Personas: ${personas}

Quedo atento a la confirmación.`;

    // Codificar el mensaje
    const mensajeCodificado = encodeURIComponent(mensaje);

    // Crear el enlace
    const enlace =
        `https://wa.me/${telefonoRestaurante}?text=${mensajeCodificado}`;

    // Abrir WhatsApp
    window.open(enlace, "_blank");

});
