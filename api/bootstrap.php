<?php

declare(strict_types=1);

session_start();

require_once __DIR__ . '/../config/database.php';

header('Content-Type: application/json; charset=UTF-8');

function readJsonInput(): array
{
    $rawInput = file_get_contents('php://input');

    if ($rawInput === false || trim($rawInput) === '') {
        return [];
    }

    $data = json_decode($rawInput, true);

    return is_array($data) ? $data : [];
}

function jsonResponse(array $payload, int $statusCode = 200): void
{
    http_response_code($statusCode);
    echo json_encode($payload);
    exit;
}

function requireLogin(): int
{
    $userId = $_SESSION['user_id'] ?? null;

    if (!is_int($userId)) {
        jsonResponse([
            'success' => false,
            'message' => 'Please log in first.',
        ], 401);
    }

    return $userId;
}
