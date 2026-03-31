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
$fullName = trim((string) ($data['fullName'] ?? ''));
$username = trim((string) ($data['username'] ?? ''));
$collegeEmail = strtolower(trim((string) ($data['collegeEmail'] ?? '')));
$age = (int) ($data['age'] ?? 0);
$department = trim((string) ($data['department'] ?? ''));
$year = trim((string) ($data['year'] ?? ''));
$favoriteSpot = trim((string) ($data['favoriteSpot'] ?? ''));
$lookingFor = trim((string) ($data['lookingFor'] ?? ''));
$interestsInput = trim((string) ($data['interests'] ?? ''));
$bio = trim((string) ($data['bio'] ?? ''));
$password = trim((string) ($data['password'] ?? ''));

$publicEmailProviders = [
    'gmail.com',
    'yahoo.com',
    'outlook.com',
    'hotmail.com',
    'icloud.com',
    'proton.me',
];

if (
    $fullName === '' ||
    $username === '' ||
    $collegeEmail === '' ||
    $age === 0 ||
    $department === '' ||
    $year === '' ||
    $favoriteSpot === '' ||
    $lookingFor === '' ||
    $interestsInput === '' ||
    $bio === '' ||
    $password === ''
) {
    jsonResponse([
        'success' => false,
        'message' => 'Fill all student details.',
    ], 422);
}

if (strlen($fullName) < 3) {
    jsonResponse([
        'success' => false,
        'message' => 'Full name must be at least 3 characters.',
    ], 422);
}

if (strlen($username) < 3) {
    jsonResponse([
        'success' => false,
        'message' => 'Username must be at least 3 characters.',
    ], 422);
}

if (!filter_var($collegeEmail, FILTER_VALIDATE_EMAIL)) {
    jsonResponse([
        'success' => false,
        'message' => 'Enter a valid college email.',
    ], 422);
}

$emailDomain = substr(strrchr($collegeEmail, '@') ?: '', 1);

if ($emailDomain === '' || in_array($emailDomain, $publicEmailProviders, true)) {
    jsonResponse([
        'success' => false,
        'message' => 'Use your college email, not a personal email.',
    ], 422);
}

if ($age < 18) {
    jsonResponse([
        'success' => false,
        'message' => 'You must be at least 18 to sign up.',
    ], 422);
}

if (strlen($password) < 6) {
    jsonResponse([
        'success' => false,
        'message' => 'Password must be at least 6 characters.',
    ], 422);
}

$interests = array_values(array_filter(array_map(
    static fn (string $value): string => trim($value),
    explode(',', $interestsInput)
)));

if (count($interests) < 2) {
    jsonResponse([
        'success' => false,
        'message' => 'Add at least two interests.',
    ], 422);
}

$interestsString = implode(', ', array_slice($interests, 0, 6));
$passwordHash = password_hash($password, PASSWORD_DEFAULT);
$pdo = getDatabaseConnection();

$checkStmt = $pdo->prepare(
    'SELECT id FROM users WHERE username = ? OR college_email = ? LIMIT 1'
);
$checkStmt->execute([$username, $collegeEmail]);

if ($checkStmt->fetch()) {
    jsonResponse([
        'success' => false,
        'message' => 'Username or college email already exists.',
    ], 409);
}

try {
    $pdo->beginTransaction();

    $userStmt = $pdo->prepare(
        'INSERT INTO users
        (full_name, username, college_email, age, department, year_label, interests, bio, favorite_spot, looking_for, password_hash)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $userStmt->execute([
        $fullName,
        $username,
        $collegeEmail,
        $age,
        $department,
        $year,
        $interestsString,
        $bio,
        $favoriteSpot,
        $lookingFor,
        $passwordHash,
    ]);

    $profileStmt = $pdo->prepare(
        'INSERT INTO profiles
        (name, age, department, year_label, interests, bio, favorite_spot, looking_for, interest_score)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $profileStmt->execute([
        $fullName,
        $age,
        $department,
        $year,
        $interestsString,
        $bio,
        $favoriteSpot,
        $lookingFor,
        0,
    ]);

    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    jsonResponse([
        'success' => false,
        'message' => 'Unable to create your student account right now.',
    ], 500);
}

jsonResponse([
    'success' => true,
    'message' => 'Account created successfully.',
], 201);
