CREATE DATABASE IF NOT EXISTS wooing_db;
USE wooing_db;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  username VARCHAR(100) NOT NULL UNIQUE,
  college_email VARCHAR(150) NOT NULL UNIQUE,
  age TINYINT UNSIGNED NOT NULL,
  department VARCHAR(100) NOT NULL,
  year_label VARCHAR(50) NOT NULL,
  interests VARCHAR(255) NOT NULL,
  bio TEXT NOT NULL,
  favorite_spot VARCHAR(120) NOT NULL,
  looking_for VARCHAR(120) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS profiles (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  age TINYINT UNSIGNED NOT NULL,
  department VARCHAR(100) NOT NULL,
  year_label VARCHAR(50) NOT NULL,
  interests VARCHAR(255) NOT NULL,
  bio TEXT NOT NULL,
  favorite_spot VARCHAR(120) NOT NULL,
  looking_for VARCHAR(120) NOT NULL,
  interest_score INT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO profiles (name, age, department, year_label, interests, bio, favorite_spot, looking_for, interest_score)
SELECT
  'Aisha Khan',
  20,
  'Computer Science',
  '2nd Year',
  'Poetry, Night walks, Cafe hopping',
  'Usually found between lab hours and late-evening chai breaks. Looking for someone who likes calm conversations and funny reels.',
  'Library lawn',
  'Coffee dates',
  42
WHERE NOT EXISTS (SELECT 1 FROM profiles WHERE name = 'Aisha Khan');

INSERT INTO profiles (name, age, department, year_label, interests, bio, favorite_spot, looking_for, interest_score)
SELECT
  'Rahul Menon',
  21,
  'Commerce',
  '3rd Year',
  'Basketball, Finance memes, Cold coffee',
  'Event club regular, commerce major, and the guy who always knows where the best snacks are on campus.',
  'Main canteen',
  'Something serious',
  37
WHERE NOT EXISTS (SELECT 1 FROM profiles WHERE name = 'Rahul Menon');

INSERT INTO profiles (name, age, department, year_label, interests, bio, favorite_spot, looking_for, interest_score)
SELECT
  'Nivetha S',
  19,
  'Computer Science',
  '1st Year',
  'Design, Indie music, Coding',
  'Still new on campus, but already collecting playlists, favorite corners, and good people.',
  'Media lab',
  'Study partner',
  34
WHERE NOT EXISTS (SELECT 1 FROM profiles WHERE name = 'Nivetha S');

INSERT INTO profiles (name, age, department, year_label, interests, bio, favorite_spot, looking_for, interest_score)
SELECT
  'Arjun Rao',
  22,
  'Management',
  'PG',
  'Case studies, Badminton, Sunset walks',
  'MBA student with a soft spot for long campus walks and well-planned dates that feel effortless.',
  'Business block terrace',
  'Just vibing',
  28
WHERE NOT EXISTS (SELECT 1 FROM profiles WHERE name = 'Arjun Rao');

INSERT INTO profiles (name, age, department, year_label, interests, bio, favorite_spot, looking_for, interest_score)
SELECT
  'Meera Joseph',
  20,
  'English',
  '2nd Year',
  'Books, Journaling, Open mics',
  'Writes tiny poems in the margins of notebooks and says yes to every bookstore trip.',
  'Humanities corridor',
  'Coffee dates',
  31
WHERE NOT EXISTS (SELECT 1 FROM profiles WHERE name = 'Meera Joseph');

INSERT INTO profiles (name, age, department, year_label, interests, bio, favorite_spot, looking_for, interest_score)
SELECT
  'Kiran Patel',
  21,
  'Psychology',
  '3rd Year',
  'Podcasts, Sketching, Campus festivals',
  'The friend who remembers everybody''s birthday and somehow makes every group project less stressful.',
  'Psych block steps',
  'Something serious',
  26
WHERE NOT EXISTS (SELECT 1 FROM profiles WHERE name = 'Kiran Patel');
