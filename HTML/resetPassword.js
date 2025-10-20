document.getElementById('resetForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const password1 = document.getElementById('password1').value;
  const password2 = document.getElementById('password2').value;
  const mensaje = document.getElementById('mensaje');
  
  if (password1 !== password2) {
    mensaje.textContent = "Las contraseñas no coinciden.";
    mensaje.style.color = "red";
    return;
  }

  // Obtener el contacto del usuario desde la URL
  const params = new URLSearchParams(window.location.search);
  const contacto = params.get('contacto');

  if (!contacto) {
    mensaje.textContent = "No se pudo identificar el usuario. Intente ingresar nuevamente.";
    mensaje.style.color = "red";
    return;
  }

  try {
    // ✅ Cambiado a la ruta correcta y ajustado el cuerpo de la petición
    const res = await fetch('http://localhost:8080/api/resetPassword', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contacto, password: password1 })
    });


    const result = await res.json();
    console.log(result); // 👈 muestra la respuesta del backend

    if (result.response === "OK") {
      mensaje.textContent = "Contraseña actualizada correctamente.";
      mensaje.style.color = "green";
      // opcional: volver al login después de unos segundos
      setTimeout(() => {
        window.location.href = "loginClient.html";
      }, 2000);
    } else {
      mensaje.textContent = "Error: " + (result.message || "No se pudo actualizar la contraseña.");
      mensaje.style.color = "red";
    }
  } catch (error) {
    console.error(error);
    mensaje.textContent = "Error de conexión con el servidor.";
    mensaje.style.color = "red";
  }
});
