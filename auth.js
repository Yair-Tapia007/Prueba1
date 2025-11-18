document.addEventListener('DOMContentLoaded', () => {
    // Lógica para los formularios de autenticación
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // Manejo de Inicio de Sesión
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            console.log('Intento de inicio de sesión...');
            // Simular envío de datos a la API REST TecnoMap [cite: 132]
            // Usar método validarAcceso(usuario, contraseña) de la Clase Sistema [cite: 252]
            
            // Retroalimentación al usuario (Principio de Diseño UI/UX) 
            alert('Enviando credenciales al servidor...');
        });
    }

    // Manejo de Registro
    if (registerForm) {
        registerForm.addEventListener('submit', (event) => {
            event.preventDefault();
            console.log('Intento de registro de nuevo usuario...');
            // El código de validación del formulario (prevención de errores) iría aquí [cite: 520]

            // Simular envío de datos para crear un nuevo usuario
            alert('Registrando nuevo usuario...');
        });
    }
});