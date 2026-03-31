<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

requireLogin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse([
        'success' => false,
        'message' => 'Method not allowed.',
    ], 405);
}

$data = readJsonInput();
$profileId = (int) ($data['profileId'] ?? 0);

if ($profileId <= 0) {
    jsonResponse([
        'success' => false,
        'message' => 'Invalid profile selected.',
    ], 422);
}

$pdo = getDatabaseConnection();
$updateStmt = $pdo->prepare(
    'UPDATE profiles SET interest_score = interest_score + 1 WHERE id = ?'
);
$updateStmt->execute([$profileId]);

if ($updateStmt->rowCount() === 0) {
    jsonResponse([
        'success' => false,
        'message' => 'Profile not found.',
    ], 404);
}

jsonResponse([
    'success' => true,
    'message' => 'Interest sent successfully.',
]);
