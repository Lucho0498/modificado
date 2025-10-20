const form = document.querySelector('.form');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  const mensaje = document.getElementById('resultado');
  mensaje.style.textAlign = 'center';

  if (!data.contacto || !data.password) {
    mensaje.style.color = 'red';
    mensaje.textContent = 'Debe completar todos los campos';
    return;
  }

  // Comprobamos el checkbox directamente (más fiable que leer FormData para checkboxes)
  const termsChecked = document.querySelector('input[name="termscondition"]')?.checked;
  if (!termsChecked) {
    mensaje.style.color = 'red';
    mensaje.textContent = 'Debe aceptar los Términos y Condiciones';
    return;
  }

  const nuevoCliente = {
    contacto: data.contacto,
    password: data.password,
  };

  try {
    const res = await fetch('http://localhost:8080/api/addCliente', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoCliente),
    });

    const result = await res.json();

    if (result.response === 'OK') {
      mensaje.style.color = 'green';
      mensaje.textContent = 'Registro exitoso. Redirigiendo al login...';
      setTimeout(() => {
        // NO auto-login: redirigimos al login para que el usuario ingrese con su nueva cuenta
        window.location.href = 'loginClient.html';
      }, 1200);
    } else {
      mensaje.style.color = 'red';
      mensaje.textContent = 'Error: ' + (result.message || 'Respuesta inesperada del servidor');
    }
  } catch (error) {
    console.error(error);
    mensaje.style.color = 'red';
    mensaje.textContent = 'Error al registrar. Intente nuevamente.';
  }
});