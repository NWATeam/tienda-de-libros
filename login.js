<!--luis.este codigo sirve para la funcion de los componentes que hay en la pagina de registro login-->
<!--ivon. aqui se guardan los datos enviados en login y manda alertas si los datos se ingresan mal-->
const formularioLogin = document.getElementById("loginForm");

formularioLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;

    // Obtener usuarios registrados
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    // Buscar usuario
    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );

    if (usuarioEncontrado) {

        // Comprobar que tenga semestre registrado
        if (usuarioEncontrado.semestre === undefined ||
            usuarioEncontrado.semestre === null ||
            usuarioEncontrado.semestre === "") {

            alert("Este usuario no tiene un semestre registrado.");
            return;
        }

        // Obtener semestre
        const semestre = String(usuarioEncontrado.semestre).trim();

        // Guardar usuario actual
        const usuarioActual = {
            ...usuarioEncontrado,
            semestre: semestre
        };

        localStorage.setItem(
            "usuarioActual",
            JSON.stringify(usuarioActual)
        );

        // Guardar semestre actual
        localStorage.setItem("semestreActual", semestre);

        alert("¡Bienvenido, " + usuarioEncontrado.nombre + "!");

        // Ir a la tienda
        window.location.href = "inicio_comprar.html";

    } else {

        alert("Número de control o contraseña incorrectos.");

    }
});
