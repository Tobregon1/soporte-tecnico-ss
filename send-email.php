<?php
/**
 * SISTEMA DE ENVÍO DE CORREOS VÍA SMTP (PLAN B)
 * Este script utiliza PHPMailer para enviar correos usando tu cuenta de Gmail directamente.
 */

ob_start(); // Capturar cualquier salida accidental
error_reporting(E_ALL);
ini_set('display_errors', 0);

// Función para manejar errores fatales y devolver JSON
register_shutdown_function(function() {
    $error = error_get_last();
    if ($error !== NULL && in_array($error['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR])) {
        ob_end_clean();
        header('Content-Type: application/json');
        echo json_encode([
            'success' => false,
            'message' => 'Error fatal de PHP: ' . $error['message'],
            'file' => basename($error['file']),
            'line' => $error['line']
        ]);
        exit;
    }
});

header('Content-Type: application/json');

// DETECCIÓN DINÁMICA DE PHPMailer
$possible_paths = [
    'PHPMailer-master/src/',
    'PHPMailer/src/',
    'PHPMailer-master/',
    'PHPMailer/'
];

$found_path = null;
foreach ($possible_paths as $path) {
    if (file_exists($path . 'PHPMailer.php')) {
        $found_path = $path;
        break;
    }
}

if (!$found_path) {
    http_response_code(500);
    echo json_encode([
        'success' => false, 
        'message' => 'No se encontró la librería PHPMailer. Asegúrate de subir la carpeta PHPMailer correctamente.',
        'debug_info' => 'Carpeta PHPMailer detectada: ' . (is_dir('PHPMailer') ? 'SÍ' : 'NO')
    ]);
    exit;
}

require $found_path . 'Exception.php';
require $found_path . 'PHPMailer.php';
require $found_path . 'SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// CONFIGURACIÓN DE TU CUENTA (Igual que en Node.js)
$email_usuario = 'info@solucionesyservicios.com.ar'; // Cambia esto
$email_password = 'vjpz tlqf gkde jccj'; // Cambia esto

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        $mail = new PHPMailer(true);

        // Configuración del Servidor SMTP
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = $email_usuario;
        $mail->Password   = $email_password;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;
        $mail->CharSet    = 'UTF-8';

        // Recoger datos del formulario
        $entidad = $_POST['Entidad'] ?? 'No especificada';
        $fecha = $_POST['Fecha'] ?? date('Y-m-d');
        $email_destino = $_POST['email_destino'] ?? '';
        $tecnico = $_POST['Técnico'] ?? 'No especificado';
        $tipo_soporte = $_POST['Tipo_de_Soporte'] ?? 'No especificado';
        $descripcion = $_POST['Descripción'] ?? 'Sin descripción';
        $observaciones = $_POST['Observaciones'] ?? '';
        $recibido_por = $_POST['Responsable_Entidad'] ?? 'No especificado';

        if (empty($email_destino)) {
            throw new Exception("El correo de destino es obligatorio");
        }

        // Remitente y Destinatario
        $mail->setFrom($email_usuario, 'Soporte Técnico');
        $mail->addAddress($email_destino);
        $mail->addCC($email_usuario); // Copia para ti

        // Archivo Adjunto
        if (isset($_FILES['attachment']) && $_FILES['attachment']['error'] === UPLOAD_ERR_OK) {
            $mail->addAttachment($_FILES['attachment']['tmp_name'], $_FILES['attachment']['name']);
        }

        // Contenido del Email
        $mail->isHTML(true);
        $mail->Subject = "📋 Constancia de Soporte Técnico - $entidad";
        
        $body = "
        <div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;'>
            <h2 style='color: #5dade2; border-bottom: 3px solid #2e86c1; padding-bottom: 10px;'>
                📋 Constancia de Soporte Técnico
            </h2>
            <table style='width: 100%; border-collapse: collapse; margin-top: 20px;'>
                <tr style='background-color: #f7fafc;'>
                    <td style='padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;'>Entidad</td>
                    <td style='padding: 12px; border: 1px solid #e2e8f0;'>$entidad</td>
                </tr>
                <tr>
                    <td style='padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;'>Fecha</td>
                    <td style='padding: 12px; border: 1px solid #e2e8f0;'>$fecha</td>
                </tr>
                <tr style='background-color: #f7fafc;'>
                    <td style='padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;'>Técnico</td>
                    <td style='padding: 12px; border: 1px solid #e2e8f0;'>$tecnico</td>
                </tr>
                <tr>
                    <td style='padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;'>Tipo de Soporte</td>
                    <td style='padding: 12px; border: 1px solid #e2e8f0;'>$tipo_soporte</td>
                </tr>
                <tr style='background-color: #f7fafc;'>
                    <td style='padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;'>Descripción</td>
                    <td style='padding: 12px; border: 1px solid #e2e8f0;'>$descripcion</td>
                </tr>
                " . ($observaciones ? "
                <tr>
                    <td style='padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;'>Observaciones</td>
                    <td style='padding: 12px; border: 1px solid #e2e8f0;'>$observaciones</td>
                </tr>" : "") . "
                <tr style='background-color: #f7fafc;'>
                    <td style='padding: 12px; border: 1px solid #e2e8f0; font-weight: bold;'>Recibido por</td>
                    <td style='padding: 12px; border: 1px solid #e2e8f0;'>$recibido_por</td>
                </tr>
            </table>
            <p style='margin-top: 30px; color: #718096; font-size: 12px; text-align: center;'>
                Este email fue generado automáticamente por el sistema de Soporte Técnico.
            </p>
        </div>";

        $mail->Body = $body;

        $mail->send();
        echo json_encode(['success' => true, 'message' => 'Email enviado correctamente vía SMTP']);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => "Error al enviar: {$mail->ErrorInfo}"]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}
