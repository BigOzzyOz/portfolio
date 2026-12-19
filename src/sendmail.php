<?php

// Liest ein Textfeld aus dem JSON. Alles andere als ein String wird zu ''.
function field($params, $key) {
    $value = $params->$key ?? '';
    return is_string($value) ? trim($value) : '';
}

function fail($text) {
    http_response_code(400);
    echo $text;
    exit;
}

$allowedOrigins = [
    'https://jan-holtschke.de',
    'https://www.jan-holtschke.de',
    'http://localhost:4200',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    if (!in_array($origin, $allowedOrigins, true)) {
        http_response_code(403);
        exit;
    }
    header("Access-Control-Allow-Origin: $origin");
    header("Vary: Origin");
}

switch ($_SERVER['REQUEST_METHOD']) {
    case "OPTIONS":
        header("Access-Control-Allow-Methods: POST");
        header("Access-Control-Allow-Headers: content-type");
        exit;

    case "POST":
        $params = json_decode(file_get_contents('php://input'));
        if (!is_object($params)) {
            fail("Invalid request.");
        }

        // Honeypot: Menschen sehen das Feld nicht. Ist es gefüllt, war es ein Bot.
        // Wir tun so, als ob alles geklappt hat, und senden nichts.
        if (field($params, 'website') !== '') {
            http_response_code(200);
            echo "Message sent successfully.";
            exit;
        }

        $name    = field($params, 'name');
        $email   = field($params, 'email');
        $message = field($params, 'message');
        $privacy = ($params->privacy ?? false) === true;

        if ($name === '' || $email === '' || $message === '') {
            fail("Missing required fields.");
        }
        if (!$privacy) {
            fail("Privacy policy not accepted.");
        }

        $nameLength    = mb_strlen($name, 'UTF-8');
        $messageLength = mb_strlen($message, 'UTF-8');
        if ($nameLength < 3 || $nameLength > 40) {
            fail("Invalid name length.");
        }
        if ($messageLength < 4 || $messageLength > 1000) {
            fail("Invalid message length.");
        }
        if (strlen($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            fail("Invalid email address.");
        }

        $safeName    = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
        $safeEmail   = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
        $safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));

        $recipient = 'kontakt@jan-holtschke.de';
        $subject   = "Nachricht aus deinem Portfolio";
        $body = "
            <h2>Neue Nachricht über dein Portfolio</h2>
            <p><strong>Name:</strong> $safeName</p>
            <p><strong>E-Mail:</strong> $safeEmail</p>
            <p><strong>Nachricht:</strong><br>$safeMessage</p>
            <p>Diese Nachricht wurde über das Kontaktformular deines Portfolios gesendet.</p>
            <p><strong>Datenschutz akzeptiert:</strong> Ja</p>
        ";

        $headers   = array();
        $headers[] = 'MIME-Version: 1.0';
        $headers[] = 'Content-type: text/html; charset=utf-8';
        $headers[] = "From: noreply@jan-holtschke.de";
        $headers[] = "Reply-To: $email";

        if (mail($recipient, $subject, $body, implode("\r\n", $headers))) {
            http_response_code(200);
            echo "Message sent successfully.";
        } else {
            http_response_code(500);
            echo "Failed to send message.";
        }
        break;

    default:
        header("Allow: POST", true, 405);
        exit;
}