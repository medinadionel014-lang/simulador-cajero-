document.addEventListener("DOMContentLoaded", () => {

  const usuarioActivo = JSON.parse(localStorage.getItem("usuarioActivo"));
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let historial = JSON.parse(localStorage.getItem("historial")) || [];

  if (!usuarioActivo) {
    window.location.href = "index.html";
    return;
  }

  const bienvenida = document.getElementById("bienvenida");
  const saldoSpan = document.getElementById("saldo");
  const inputMonto = document.getElementById("monto");

  bienvenida.textContent = "Bienvenido " + usuarioActivo.nombre;

  // 🔥 FORMATO MONEDA
  function formatearSaldo(saldo) {
    return saldo.toLocaleString("es-AR", {
      style: "currency",
      currency: "ARS"
    });
  }

  saldoSpan.textContent = formatearSaldo(usuarioActivo.saldo);

  // 🔥 ACTUALIZAR DATOS
  function actualizarDatos() {
    const index = usuarios.findIndex(u => u.nombre === usuarioActivo.nombre);

    if (index !== -1) {
      usuarios[index] = usuarioActivo;
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
    }

    localStorage.setItem("usuarioActivo", JSON.stringify(usuarioActivo));
    saldoSpan.textContent = formatearSaldo(usuarioActivo.saldo);
  }

  // 🔥 RENDER HISTORIAL
  function renderHistorial() {
    const lista = document.getElementById("historial");
    lista.innerHTML = "";

    historial.forEach(mov => {
      const li = document.createElement("li");
      li.textContent = mov;
      lista.appendChild(li);
    });
  }

  renderHistorial();

  // 🔥 VALIDAR MONTO
  function validarMonto(monto) {
    if (isNaN(monto) || monto <= 0) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ingresá un monto válido"
      });
      return false;
    }
    return true;
  }

  // ============================
  // DEPOSITAR
  // ============================
  document.getElementById("btnDepositar").addEventListener("click", () => {

    const monto = parseFloat(inputMonto.value);

    if (!validarMonto(monto)) return;

    usuarioActivo.saldo += monto;
    actualizarDatos();

    historial.push("Depósito: " + formatearSaldo(monto));
    localStorage.setItem("historial", JSON.stringify(historial));
    renderHistorial();

    Swal.fire({
      icon: "success",
      title: "Depósito realizado"
    });

    inputMonto.value = "";
    inputMonto.focus();
  });

  // ============================
  // RETIRAR
  // ============================
  document.getElementById("btnRetirar").addEventListener("click", () => {

    const monto = parseFloat(inputMonto.value);

    if (!validarMonto(monto)) return;

    if (monto > usuarioActivo.saldo) {
      Swal.fire({
        icon: "error",
        title: "Saldo insuficiente"
      });
      return;
    }

    usuarioActivo.saldo -= monto;
    actualizarDatos();

    historial.push("Retiro: " + formatearSaldo(monto));
    localStorage.setItem("historial", JSON.stringify(historial));
    renderHistorial();

    Swal.fire({
      icon: "success",
      title: "Retiro realizado"
    });

    inputMonto.value = "";
    inputMonto.focus();
  });

  // ============================
  // LOGOUT
  // ============================
  document.getElementById("btnLogout").addEventListener("click", () => {
    localStorage.removeItem("usuarioActivo");

    Swal.fire({
      icon: "info",
      title: "Sesión cerrada"
    }).then(() => {
      window.location.href = "index.html";
    });
  });

});