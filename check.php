<?php
header('Content-Type: text/plain');
echo "--- DIAGNÓSTICO DE SERVIDOR ---\n";
echo "PHP Version: " . phpversion() . "\n";
echo "Directorio actual: " . getcwd() . "\n";

echo "\n--- VERIFICACIÓN DE ARCHIVOS ---\n";
$files_to_check = [
    'index.html',
    'send-email.php',
    'PHPMailer/',
    'PHPMailer/src/PHPMailer.php',
    'PHPMailer-master/src/PHPMailer.php'
];

foreach ($files_to_check as $file) {
    echo "$file: " . (file_exists($file) ? "EXISTE" : "NO EXISTE") . (is_dir($file) ? " (Carpeta)" : "") . "\n";
}

echo "\n--- BUSCANDO PHPMailer.php EN SUBDIRECTORIOS ---\n";
$it = new RecursiveDirectoryIterator(".");
foreach(new RecursiveIteratorIterator($it) as $file) {
    if (basename($file) == 'PHPMailer.php') {
        echo "ENCONTRADO EN: " . $file . "\n";
    }
}
?>
