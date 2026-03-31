<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

requireLogin();

$pdo = getDatabaseConnection();
$stmt = $pdo->query(
    'SELECT id, name, age, department, year_label, interests, bio, favorite_spot, looking_for, interest_score
     FROM profiles
     ORDER BY interest_score DESC, name ASC'
);

$profiles = array_map(
    static function (array $profile): array {
        return [
            'id' => (int) $profile['id'],
            'name' => (string) $profile['name'],
            'age' => (int) $profile['age'],
            'department' => (string) $profile['department'],
            'year' => (string) $profile['year_label'],
            'interests' => (string) $profile['interests'],
            'bio' => (string) $profile['bio'],
            'favoriteSpot' => (string) $profile['favorite_spot'],
            'lookingFor' => (string) $profile['looking_for'],
            'score' => (int) $profile['interest_score'],
        ];
    },
    $stmt->fetchAll()
);

jsonResponse([
    'success' => true,
    'profiles' => $profiles,
]);
