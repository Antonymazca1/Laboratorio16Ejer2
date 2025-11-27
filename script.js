document.getElementById("formulario").addEventListener("submit", function(event){
    event.preventDefault(); // Evita que el formulario recargue la página

    let nombre = document.getElementById("nombre");
    let email = document.getElementById("email");
    let mensaje = document.getElementById("mensaje");

    let hayError = false;
    mensaje.textContent = "";
    
    // Resetear estilos
    nombre.classList.remove("error");
    email.classList.remove("error");

    // Validar nombre
    if(nombre.value.trim() === ""){
        nombre.classList.add("error");
        mensaje.textContent = "Por favor completa todos los campos.";
        hayError = true;
    }

    // Validar email vacío
    if(email.value.trim() === ""){
        email.classList.add("error");
        mensaje.textContent = "Por favor, completa todos los campos.";
        hayError = true;
    }

    // Validar formato del email
    if(email.value.includes("@") === false){
        email.classList.add("error");
        mensaje.textContent = "El email debe contener '@'.";
        hayError = true;
    }

    // Valida si no hay errores
    if(!hayError){
        mensaje.style.color = "green";
        mensaje.textContent = "Formulario enviado correctamente";
    } else {
        mensaje.style.color = "red";
    }
});
