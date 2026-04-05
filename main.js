document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('webhookForm');
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');

    // IMPORTANTE: Reemplazar esta URL con la tuya (Webhook válido).
    // El enlace "discord.gg..." proporcionado es una invitación de servidor. 
    // Para que funcione, debes ir a Configuración del servidor -> Integraciones -> Webhooks -> Crear Webhook y copiar su URL.
    // Ej: https://discord.com/api/webhooks/123456789/...
    const DISCORD_WEBHOOK_URL = '';

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (!DISCORD_WEBHOOK_URL) {
            showStatus('⚠️ Sistema de formulario en pruebas local. Debes establecer tu API Webhook en main.js', 'error');
            return;
        }

        const name = document.getElementById('name').value;
        const serverLink = document.getElementById('serverLink').value;
        const problem = document.getElementById('problem').value;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';
        formStatus.style.display = 'none';

        const payload = {
            embeds: [
                {
                    title: "🔔 Nueva Solicitud de Auditoría S-Solution",
                    color: 65366, // Color verde (#00ff88)
                    fields: [
                        {
                            name: "👤 Nombre / Alias",
                            value: name,
                            inline: true
                        },
                        {
                            name: "🔗 Enlace del Servidor",
                            value: serverLink,
                            inline: true
                        },
                        {
                            name: "🚨 Problema Principal",
                            value: problem
                        }
                    ],
                    timestamp: new Date().toISOString()
                }
            ]
        };

        try {
            const response = await fetch(DISCORD_WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                showStatus('¡Solicitud enviada con éxito! Nos pondremos en contacto.', 'success');
                form.reset();
            } else {
                throw new Error('Error en la respuesta del webhook');
            }
        } catch (error) {
            showStatus('Ocurrió un error al enviar la solicitud. Revisa la consola o intenta más tarde.', 'error');
            console.error(error);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Solicitud';
        }
    });

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status status-${type}`;
    }
});
