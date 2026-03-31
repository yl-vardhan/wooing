<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse([
        'success' => false,
        'message' => 'Method not allowed.',
    ], 405);
}

$data = readJsonInput();
$username = trim((string) ($data['username'] ?? ''));
$password = trim((string) ($data['password'] ?? ''));

if ($username === '' || $password === '') {
    jsonResponse([
        'success' => false,
        'message' => 'Please fill all fields.',
    ], 422);
}

$pdo = getDatabaseConnection();
$stmt = $pdo->prepare(
    'SELECT id, full_name, username, password_hash FROM users WHERE username = ? LIMIT 1'
);
$stmt->execute([$username]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, (string) $user['password_hash'])) {
    jsonResponse([
        'success' => false,
        'message' => 'Invalid username or password.',
    ], 401);
}

$_SESSION['user_id'] = (int) $user['id'];
$_SESSION['username'] = (string) $user['username'];
$_SESSION['full_name'] = (string) $user['full_name'];

jsonResponse([
    'success' => true,
    'message' => 'Login successful.',
    'user' => [
        'id' => (int) $user['id'],
        'fullName' => (string) $user['full_name'],
        'username' => (string) $user['username'],
    ],
]);
