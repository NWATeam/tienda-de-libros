<!--luis.este codigo sirve para darle funcion a lo que agregaste en html-->
<!--ivon. aqui se evaluan que los datos esten correctos-->

document.getElementById("registroForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;

    if (password !== confirmar) {
        alert("Passwords do not match.");
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const control = document.getElementById("control").value.trim();

    if (usuarios.some(u => u.control === control)) {
        alert("This student ID is already registered.");
        return;
    }

    usuarios.push({
        nombre: document.getElementById("nombre").value.trim(),
        control: control,
        semestre: document.getElementById("semestre").value,
        especialidad: document.getElementById("especialidad").value.trim(),
        turno: document.getElementById("turno").value,
        password: password
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    alert("Account created. Now log in.");
    window.location.href = "login.html";
});
