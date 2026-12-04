<!--luis.este codigo sirve para la funcion de los componentes que hay en la pagina de registro login-->
<!--ivon. aqui se guardan los datos enviados en login y manda alertas si los datos se ingresan mal-->
const formularioLogin = document.getElementById("loginForm");

formularioLogin.addEventListener("submit", function(event) {
    event.preventDefault();

    const control = document.getElementById("control").value.trim();
    const password = document.getElementById("password").value;

    // Get registered users
    const usuarios = JSON.parse(
        localStorage.getItem("usuarios") || "[]"
    );

    // Find user
    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.control === control &&
        usuario.password === password
    );

    if (usuarioEncontrado) {

        // Check if the user has a registered semester
        if (usuarioEncontrado.semestre === undefined ||
            usuarioEncontrado.semestre === null ||
            usuarioEncontrado.semestre === "") {

            alert("This user does not have a registered semester.");
            return;
        }

        // Get semester
        const semestre = String(usuarioEncontrado.semestre).trim();

        // Save current user
        const usuarioActual = {
            ...usuarioEncontrado,
            semestre: semestre
        };

        localStorage.setItem(
            "usuarioActual",
            JSON.stringify(usuarioActual)
        );

        // Save current semester
        localStorage.setItem("semestreActual", semestre);

        alert("Welcome, " + usuarioEncontrado.nombre + "!");

        // Go to the store
        window.location.href = "inicio.html";

    } else {

        alert("Incorrect student ID or password.");

    }
});

