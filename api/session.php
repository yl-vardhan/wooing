<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$isLoggedIn = isset($_SESSION['user_id'], $_SESSION['username']);

jsonResponse([
    'success' => true,
    'loggedIn' => $isLoggedIn,
    'user' => $isLoggedIn ? [
        'id' => (int) $_SESSION['user_id'],
        'fullName' => (string) ($_SESSION['full_name'] ?? ''),
        'username' => (string) $_SESSION['username'],
    ] : null,
]);
