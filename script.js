document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('supportForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('span');

    // Establecer fecha actual por defecto
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('fecha').value = today;

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevenir envío tradicional

        // Validar email de destino
        const emailDestino = document.getElementById('email_destino').value.trim();
        if (!emailDestino || !emailDestino.includes('@')) {
            alert('Por favor, ingresa un correo de destino válido');
            return;
        }

        // Cambiar estado visual del botón
        btnText.textContent = 'Enviando...';
        submitBtn.style.opacity = '0.7';
        submitBtn.style.pointerEvents = 'none';

        try {
            // Preparar datos del formulario
            const formData = new FormData(form);

            // Determinar el backend (Local o Hostinger)
            const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

            // CONFIGURACIÓN: Usar PHP para Hostinger (Plan B con SMTP)
            const backendType = 'php';

            let endpoint;
            if (isLocalhost) {
                endpoint = 'http://localhost:3000/send-email';
            } else {
                endpoint = backendType === 'node' ? '/send-email' : './send-email.php';
            }

            // Enviar al backend
            const response = await fetch(endpoint, {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                // Éxito
                btnText.textContent = '✓ Enviado';
                submitBtn.style.background = '#48bb78';

                alert('✅ Email enviado correctamente a ' + emailDestino);

                // Resetear formulario después de 2 segundos
                setTimeout(() => {
                    form.reset();
                    document.getElementById('fecha').value = today;
                    btnText.textContent = 'Enviar';
                    submitBtn.style.opacity = '1';
                    submitBtn.style.pointerEvents = 'auto';
                    submitBtn.style.background = '';
                }, 2000);
            } else {
                // Error del servidor
                throw new Error(result.message || 'Error al enviar el email');
            }

        } catch (error) {
            console.error('Error:', error);

            // Mostrar error
            btnText.textContent = '✗ Error';
            submitBtn.style.background = '#f56565';

            alert('❌ Error al enviar el email: ' + error.message + '\n\nAsegúrate de que el servidor backend esté ejecutándose.');

            // Restaurar botón después de 3 segundos
            setTimeout(() => {
                btnText.textContent = 'Enviar';
                submitBtn.style.opacity = '1';
                submitBtn.style.pointerEvents = 'auto';
                submitBtn.style.background = '';
            }, 3000);
        }
    });
});
