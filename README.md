# Sistema de Formulario de Soporte Técnico

Sistema completo para envío de constancias de soporte técnico con backend Node.js y Nodemailer.

## 📋 Requisitos

- Node.js (versión 14 o superior)
- Cuenta de Gmail (o servidor SMTP)
- Navegador web moderno

## 🚀 Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:

```bash
copy .env.example .env
```

Edita el archivo `.env` con tus credenciales:

```env
PORT=3000
EMAIL_USER=tu-email@gmail.com
EMAIL_PASS=tu-contraseña-de-aplicacion
```

#### ⚠️ Cómo obtener una contraseña de aplicación de Gmail

1. Ve a tu cuenta de Google: <https://myaccount.google.com/>
2. Seguridad → Verificación en 2 pasos (debe estar activada)
3. Contraseñas de aplicaciones
4. Selecciona "Correo" y "Otro (nombre personalizado)"
5. Copia la contraseña generada (16 caracteres)
6. Pégala en `EMAIL_PASS` en tu archivo `.env`

## 🎯 Uso

(Aquí puedes agregar instrucciones de uso si lo deseas)

## 📁 Estructura del Proyecto

```text
soporte-tecnico/
├── index.html          # Formulario frontend
├── style.css           # Estilos
├── script.js           # Lógica del formulario (AJAX)
├── server.js           # Servidor backend Express
├── package.json        # Dependencias Node.js
├── .env                # Variables de entorno (NO SUBIR A GIT)
├── .env.example        # Plantilla de variables
└── .gitignore          # Archivos ignorados por Git
```

## 🔧 Características

- ✅ Envío de emails sin activación previa
- ✅ Soporte para archivos adjuntos (hasta 10MB)
- ✅ Email de destino dinámico
- ✅ Formato HTML profesional en emails
- ✅ Validación de formularios
- ✅ Feedback visual (loading, success, error)

## 🌐 Deployment

### Opción 1: Heroku

```bash
heroku create
git push heroku main
heroku config:set EMAIL_USER=tu-email@gmail.com
heroku config:set EMAIL_PASS=tu-contraseña
```

### Opción 2: Vercel

Requiere configurar serverless functions. Ver documentación de Vercel.

### Opción 3: VPS (DigitalOcean, AWS, etc.)

```bash
# En el servidor
git clone <tu-repositorio>
cd soporte-tecnico
npm install
# Configurar .env
npm start
```

Usa PM2 para mantener el servidor corriendo:

```bash
npm install -g pm2
pm2 start server.js
pm2 save
```

## 🐛 Solución de Problemas

### Error: "EAUTH" al enviar email

- Verifica que tu email y contraseña sean correctos
- Asegúrate de usar una contraseña de aplicación, no tu contraseña normal
- Verifica que la verificación en 2 pasos esté activada

### Error: "fetch failed" en el frontend

- Asegúrate de que el servidor backend esté corriendo (`npm start`)
- Verifica que la URL en `script.js` sea correcta (`http://localhost:3000`)

### El archivo adjunto no llega

- Verifica que el archivo sea menor a 10MB
- Revisa los logs del servidor para ver errores

## 📧 Soporte

Para problemas o preguntas, revisa los logs del servidor en la consola donde ejecutaste `npm start`.
