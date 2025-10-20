const formE1 = document.querySelector('.form');

formE1.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(formE1);
    const data = Object.fromEntries(formData);

    if (!data.contacto || !data.password) {
        mostrarMensaje('Debe informar usuario y password para completar el acceso', 'red');
        return;
    }

    // comprobar checkbox directamente (opcional)
    const termsChecked = document.querySelector('input[name="termscondition"]')?.checked;
    if (!termsChecked) {
        mostrarMensaje('Debe aceptar los T&C para poder usar el sistema', 'red');
        return;
    }

    const API = 'http://localhost:8080/api/loginCliente';
    const options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contacto: data.contacto, password: data.password })
    };

    fetch(API, options)
        .then(res => res.json())
        .then(users => {
            if (users.response == 'OK') {
                // Guardar cliente en sessionStorage para que listarTicket lo utilice
                const clienteObj = {
                  id: users.id,
                  contacto: users.contacto,
                  nombre: users.nombre,
                  fecha_ultimo_ingreso: users.fecha_ultimo_ingreso
                };
                sessionStorage.setItem('cliente', JSON.stringify(clienteObj));

                mostrarMensaje('✔️ <b>OK</b>', 'green');
                setTimeout(() => {
                    // Redirigimos a la página de listado (el script en listarTicket.html leerá sessionStorage)
                    window.location.href = 'listarTicket.html';
                }, 1000);
            } else {
                mostrarMensaje('❌ <b>Inválida</b>', 'red');
            }
        })
        .catch(err => {
            console.error('Error login:', err);
            mostrarMensaje('Error de comunicación con el servidor', 'red');
        });
});

// Función para mostrar la bandera visual
function mostrarMensaje(msg, color) {
    const resultado1 = document.getElementById('resultado1');
    if (!resultado1) return;
    resultado1.style.color = 'white';
    resultado1.style.backgroundColor = color;
    resultado1.style.textAlign = 'center';
    resultado1.style.fontWeight = 'bold';
    resultado1.style.borderRadius = '8px';
    resultado1.style.padding = '8px 20px';
    resultado1.innerHTML = msg;
}

// Mostrar/Ocultar contraseña
const toggleBtn = document.getElementById('togglePassword');
const passwordInput = document.getElementById('passwordInput');
if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', () => {
        const isHidden = passwordInput.type === 'password';
        passwordInput.type = isHidden ? 'text' : 'password';
        toggleBtn.textContent = isHidden ? '🔒' : '👁️';
        toggleBtn.title = isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña';
    });
}

// Redirigir a resetPassword con el correo ingresado
const resetLink = document.querySelector('a[href="resetPassword.html"]');
const emailInput = document.querySelector('input[name="contacto"]');
if (resetLink && emailInput) {
    resetLink.addEventListener('click', (e) => {
        e.preventDefault();
        const correo = emailInput.value.trim();
        if (!correo) {
            alert("Por favor, escriba su correo antes de restablecer la contraseña.");
            return;
        }
        window.location.href = `resetPassword.html?contacto=${encodeURIComponent(correo)}`;
    });
}