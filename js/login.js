document.addEventListener("DOMContentLoaded", async () => {

  const mensaje = document.getElementById("mensaje");
  const form = document.getElementById("formLogin");

  // 🔥 CARGAR JSON
  async function cargarUsuarios() {
    if (!localStorage.getItem("usuarios")) {
      const response = await fetch("usuarios.json");
      const data = await response.json();
      localStorage.setItem("usuarios", JSON.stringify(data));
    }
  }

  await cargarUsuarios();

  const usuarios = JSON.parse(localStorage.getItem("usuarios"));

  // 🔥 PRECARGA (cumple consigna)
  document.getElementById("usuario").value = "Juan";
  document.getElementById("password").value = "juan";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    iniciarSesion();
  });

  function iniciarSesion() {

    const nombre = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    if (nombre === "" || password === "") {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Completá todos los campos"
      });
      return;
    }

    const usuarioEncontrado = usuarios.find(user =>
      user.nombre.toLowerCase() === nombre.toLowerCase() &&
      user.password === password
    );

    if (usuarioEncontrado) {

      localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));

      Swal.fire({
        icon: "success",
        title: "Bienvenido",
        text: "Ingreso correcto",
        timer: 1200,
        showConfirmButton: false
      });

      setTimeout(() => {
        window.location.href = "panel.html";
      }, 1200);

    } else {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Usuario o contraseña incorrectos"
      });
    }
  }

});