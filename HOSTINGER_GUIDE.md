# Guía de Despliegue en Hostinger - Soporte Técnico

Dado que tienes el plan **Business**, tienes dos formas de solucionar el problema del remitente "no-reply".

---

## 🚀 Opción 1: Usar Node.js (RECOMENDADO)

Como ya tenemos el archivo `server.js` listo y probado, es la mejor opción. Usará tu Gmail directamente y el correo llegará desde tu dirección personal.

1. **Subir archivos**: Sube todo el contenido de la carpeta (incluyendo `package.json`, `server.js` y `.env`) a tu Hostinger.
2. **Panel de Hostinger**: Busca la sección **Avanzado** -> **Node.js**.
3. **Configurar Aplicación**:
    * **Versión de Node**: 18 o superior.
    * **Directorio**: `public_html`.
    * **Archivo Principal**: `server.js`.
4. **Variables**: En el panel de Hostinger, añade las variables de entorno:
    * `EMAIL_USER`: Tu correo Gmail.
    * `EMAIL_PASS`: Tu contraseña de aplicación.
5. **Instalar y Correr**: Dale a **"NPM Install"** y luego a **"Iniciar"**.
6. **Ajuste en Frontend**: Avísame para cambiar el `script.js` y que deje de usar el archivo PHP.

---

## 🐘 Opción 2: Seguir con PHP (Más simple, pero requiere cambios)

Si no quieres configurar Node.js, debemos actualizar el archivo `send-email.php` para que use **SMTP**.

1. Necesitaremos subir una librería llamada **PHPMailer**.
2. Actualizaremos el código de `send-email.php` para que inicie sesión en tu Gmail.

---

## 🛠️ Solución Rápida de Remitente (Solo Nombre)

Si solo quieres que aparezca tu nombre (aunque la dirección técnica siga siendo la de Hostinger), podemos modificar una línea en el PHP actual.

> [!IMPORTANT]
> **Mi recomendación**: Activa el **Node.js** en tu panel. Es mucho más moderno, ya lo tienes incluido en tu plan Business y te quitas el problema del remitente de un solo golpe.

¿Qué opción te gustaría configurar ahora?
