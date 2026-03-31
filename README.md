# Wooing Setup

This project now uses PHP + MySQL for authentication and campus profiles.

## 1. Create the database

1. Open MySQL in XAMPP, phpMyAdmin, or the MySQL command line.
2. Run `database/schema.sql`.

## 2. Check database credentials

Edit `config/database.php` if your MySQL username or password is different.

Default values:

- Host: `127.0.0.1`
- Database: `wooing_db`
- User: `root`
- Password: empty

## 3. Run through PHP/Apache

Do not open the HTML files directly with `file:///`.

Use one of these:

- XAMPP Apache and place the folder inside `htdocs`
- PHP built-in server from the project folder:

```powershell
php -S localhost:8000
```

Then open:

- `http://localhost:8000/pages/login.html`

## 4. What changed

- Student-only signup stores full profile data in MySQL
- Login checks MySQL and creates a PHP session
- Homepage fetches richer campus profiles from MySQL
- New signups can be added to the profile feed
- "Show Interest" updates the profile score in MySQL

## 5. Demo mode

If PHP is not running yet, the homepage falls back to sample campus profiles so you can still preview the UI.
