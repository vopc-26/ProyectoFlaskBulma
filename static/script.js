// Esperamos a que todo el contenido HTML esté cargado
document.addEventListener("DOMContentLoaded", function () {

    /*
    ---------------------------------------
    MENÚ PARA CELULARES
    ---------------------------------------
    */

    // Buscamos el botón del menú
    const botonMenu = document.getElementById("boton-menu");

    // Buscamos las opciones del menú
    const menuPrincipal = document.getElementById("menu-principal");

    // Verificamos que los elementos existan
    if (botonMenu && menuPrincipal) {

        // Al hacer clic, mostramos u ocultamos el menú
        botonMenu.addEventListener("click", function () {

            botonMenu.classList.toggle("is-active");
            menuPrincipal.classList.toggle("is-active");

        });

    }


    /*
    ---------------------------------------
    BOTÓN DE SALUDO
    ---------------------------------------
    */

    const botonSaludo = document.getElementById("boton-saludo");
    const mensajeSaludo = document.getElementById("mensaje-saludo");

    if (botonSaludo && mensajeSaludo) {

        botonSaludo.addEventListener("click", function () {

            mensajeSaludo.textContent =
                "¡Hola! JavaScript está funcionando correctamente.";

        });

    }


    /*
    ---------------------------------------
    VALIDACIÓN DEL FORMULARIO
    ---------------------------------------
    */

    const formulario = document.getElementById("formulario-contacto");
    const errorFormulario = document.getElementById("error-formulario");

    if (formulario && errorFormulario) {

        formulario.addEventListener("submit", function (evento) {

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const mensaje = document.getElementById("mensaje").value.trim();

            // Revisamos que los campos tengan información
            if (nombre === "" || correo === "" || mensaje === "") {

                // Evitamos que el formulario se envíe
                evento.preventDefault();

                errorFormulario.textContent =
                    "Por favor, completa todos los campos.";

            } else {

                errorFormulario.textContent = "";

            }

        });

    }


    /*
    ---------------------------------------
    CERRAR NOTIFICACIONES
    ---------------------------------------
    */

    // Buscamos los botones con la clase delete
    const botonesCerrar = document.querySelectorAll(".notification .delete");

    botonesCerrar.forEach(function (boton) {

        boton.addEventListener("click", function () {

            // Obtenemos la notificación que contiene el botón
            const notificacion = boton.parentElement;

            // Eliminamos la notificación
            notificacion.remove();

        });

    });

});