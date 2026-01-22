require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('.')); // Servir archivos estáticos (HTML, CSS, JS)

// Configuración de multer para archivos adjuntos
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = './uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 } // Límite de 10MB
});

// Configuración de Nodemailer
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Verificar configuración de email
transporter.verify((error, success) => {
    if (error) {
        console.error('❌ Error en configuración de email:', error);
    } else {
        console.log('✅ Servidor de email listo');
    }
});

// Endpoint para enviar email
app.post('/send-email', upload.single('attachment'), async (req, res) => {
    try {
        const {
            Entidad,
            Fecha,
            email_destino,
            Técnico,
            'Tipo de Soporte': TipoSoporte,
            Descripción,
            Observaciones,
            'Responsable Entidad': ResponsableEntidad
        } = req.body;

        // Validar email de destino
        if (!email_destino || !email_destino.includes('@')) {
            return res.status(400).json({
                success: false,
                message: 'Email de destino inválido'
            });
        }

        // Construir el cuerpo del email en HTML
        const emailHTML = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #5dade2; border-bottom: 3px solid #2e86c1; padding-bottom: 10px;">
                    📋 Constancia de Soporte Técnico
                </h2>
                
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <tr style="background-color: #f7fafc;">
                        <td style="padding: 12px; border: 1px solid #e2e8f0; font-weight: bold; width: 40%;">Entidad</td>
                        <td style="padding: 12px; border: 1px solid #e2e8f0;">${Entidad}</td>
                    </tr>
                    <tr>
                        <td style="padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;">Fecha de Intervención</td>
                        <td style="padding: 12px; border: 1px solid #e2e8f0;">${Fecha}</td>
                    </tr>
                    <tr style="background-color: #f7fafc;">
                        <td style="padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;">Técnico Responsable</td>
                        <td style="padding: 12px; border: 1px solid #e2e8f0;">${Técnico}</td>
                    </tr>
                    <tr>
                        <td style="padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;">Tipo de Soporte</td>
                        <td style="padding: 12px; border: 1px solid #e2e8f0;">${TipoSoporte}</td>
                    </tr>
                    <tr style="background-color: #f7fafc;">
                        <td style="padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;">Descripción del Trabajo</td>
                        <td style="padding: 12px; border: 1px solid #e2e8f0;">${Descripción}</td>
                    </tr>
                    ${Observaciones ? `
                    <tr>
                        <td style="padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;">Observaciones</td>
                        <td style="padding: 12px; border: 1px solid #e2e8f0;">${Observaciones}</td>
                    </tr>
                    ` : ''}
                    <tr style="background-color: #f7fafc;">
                        <td style="padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;">Recibido por</td>
                        <td style="padding: 12px; border: 1px solid #e2e8f0;">${ResponsableEntidad}</td>
                    </tr>
                </table>
                
                <p style="margin-top: 30px; color: #718096; font-size: 12px; text-align: center;">
                    Este email fue generado automáticamente desde el sistema de Constancias de Soporte Técnico
                </p>
            </div>
        `;

        // Configurar opciones del email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email_destino,
            cc: process.env.EMAIL_USER, // Copia al remitente
            subject: `📋 Constancia de Soporte Técnico - ${Entidad}`,
            html: emailHTML,
            attachments: req.file ? [{
                filename: req.file.originalname,
                path: req.file.path
            }] : []
        };

        // Enviar email
        const info = await transporter.sendMail(mailOptions);

        // Eliminar archivo temporal después de enviar
        if (req.file) {
            fs.unlink(req.file.path, (err) => {
                if (err) console.error('Error al eliminar archivo temporal:', err);
            });
        }

        console.log('✅ Email enviado:', info.messageId);
        res.json({
            success: true,
            message: 'Email enviado correctamente',
            messageId: info.messageId
        });

    } catch (error) {
        console.error('❌ Error al enviar email:', error);

        // Eliminar archivo si hubo error
        if (req.file) {
            fs.unlink(req.file.path, (err) => {
                if (err) console.error('Error al eliminar archivo temporal:', err);
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error al enviar el email',
            error: error.message
        });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
