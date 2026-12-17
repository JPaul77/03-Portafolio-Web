// Obtener referencias a los elementos del HTML
const formulario = document.getElementById("formContacto");
const modal = document.getElementById("modalError");
const listaErrores = document.getElementById("listaErrores");
const btnCerrar = document.getElementById("btnCerrarModal");

formulario.addEventListener("submit", function (evento) {
    const errores = [];

    // 1. Validar que se elija 1 opción de tipo Choice (radio)
    const radioSeleccionado = document.querySelector('input[name="medio_contacto"]:checked');
    if (!radioSeleccionado) {
        errores.push("Debes elegir 1 opción de medio de contacto.");
    }

    // 2. Validar que se elijan al menos 2 Checkbox
    const checkboxesMarcados = document.querySelectorAll('input[name="servicios_interes"]:checked');
    if (checkboxesMarcados.length < 2) {
        errores.push("Debes seleccionar al menos 2 servicios de tu interés.");
    }

    // 3. Si hay errores, detener el envío y mostrar el modal
    if (errores.length > 0) {
        evento.preventDefault(); // Detiene el envío del formulario
        listaErrores.innerHTML = "";

        errores.forEach(function (mensaje) {
            const li = document.createElement("li");
            li.textContent = mensaje;
            listaErrores.appendChild(li);
        });

        modal.classList.add("mostrar");
    } else {
        // Si todo está correcto
        alert("¡Formulario válido! Gracias por tu mensaje.");
    }
});

// Cerrar el modal al hacer clic en el botón "Entendido"
btnCerrar.addEventListener("click", function () {
    modal.classList.remove("mostrar");
});

// Cerrar el modal si el usuario hace clic fuera de la caja blanca
modal.addEventListener("click", function (evento) {
    if (evento.target === modal) {
        modal.classList.remove("mostrar");
    }
});