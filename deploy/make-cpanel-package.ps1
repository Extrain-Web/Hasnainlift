# Builds the two zip files to upload to cPanel:
#   hasnainlift-app.zip  -> upload to your HOME folder (NOT inside public_html), extract as /hasnainlift-app
#   public_html.zip      -> upload into public_html and extract there
# Run from the project folder:  powershell -ExecutionPolicy Bypass -File deploy\make-cpanel-package.ps1
$ErrorActionPreference = 'Stop'
$root  = Split-Path -Parent $PSScriptRoot
$out   = Join-Path $root 'deploy\cpanel'
$app   = Join-Path $out 'hasnainlift-app'
$pub   = Join-Path $out 'public_html'
Set-Location $root

Write-Host '1/6 Building React (npm run build)...'
npm run build | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'npm run build failed' }

Write-Host '2/6 Preparing folders...'
if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory -Path $app, $pub | Out-Null

Write-Host '3/6 Copying Laravel app...'
$skip = @('node_modules','vendor','public','tests','deploy','.git','.claude')
foreach ($item in Get-ChildItem $root -Force) {
    if ($skip -contains $item.Name -or $item.Name -in @('.env','package.json','package-lock.json','vite.config.js','eslint.config.js','README.md','phpunit.xml')) { continue }
    Copy-Item $item.FullName (Join-Path $app $item.Name) -Recurse -Force
}
# Clean runtime folders so no local logs/sessions are uploaded
Get-ChildItem (Join-Path $app 'storage') -Recurse -File | Where-Object { $_.Name -ne '.gitignore' } | Remove-Item -Force
foreach ($d in 'framework\cache\data','framework\sessions','framework\views','logs','app\public') {
    New-Item -ItemType Directory -Force -Path (Join-Path $app "storage\$d") | Out-Null
}
Get-ChildItem (Join-Path $app 'bootstrap\cache') -File | Where-Object { $_.Name -ne '.gitignore' } | Remove-Item -Force
# The React source is already compiled into public/build, so it is not needed on the server
Remove-Item (Join-Path $app 'resources\js'), (Join-Path $app 'resources\css') -Recurse -Force -ErrorAction SilentlyContinue

Write-Host '4/6 Installing production PHP packages (composer --no-dev)...'
Copy-Item (Join-Path $root 'composer.json'), (Join-Path $root 'composer.lock') $app
Push-Location $app
composer install --no-dev --optimize-autoloader --no-interaction --no-scripts | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'composer install failed' }
$key = (php artisan key:generate --show --no-ansi).Trim()
Pop-Location

# Production .env (fill in the database details before uploading, or edit it on the server)
@"
APP_NAME="Hasnain Lift"
APP_ENV=production
APP_KEY=$key
APP_DEBUG=false
APP_URL=https://YOUR-DOMAIN.com
# Full path of your web folder on the server (cPanel > File Manager shows it, usually /home/CPANELUSER/public_html)
PUBLIC_PATH=/home/CPANELUSER/public_html

LOG_CHANNEL=stack
LOG_LEVEL=error

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=CPANELUSER_dbname
DB_USERNAME=CPANELUSER_dbuser
DB_PASSWORD=CHANGE_ME

SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

# Mail: create hasnainlift.bd@... or use your hosting SMTP (cPanel > Email Accounts > Connect Devices)
MAIL_MAILER=smtp
MAIL_HOST=mail.YOUR-DOMAIN.com
MAIL_PORT=465
MAIL_SCHEME=smtps
MAIL_USERNAME=noreply@YOUR-DOMAIN.com
MAIL_PASSWORD=CHANGE_ME
MAIL_FROM_ADDRESS=noreply@YOUR-DOMAIN.com
MAIL_FROM_NAME="Hasnain Lift"

INQUIRY_MAIL_TO=hasnainlift.bd@gmail.com
"@ | Set-Content -Path (Join-Path $app '.env') -Encoding UTF8

Write-Host '5/6 Building public_html...'
Copy-Item (Join-Path $root 'public\*') $pub -Recurse -Force
Remove-Item (Join-Path $pub 'hot') -ErrorAction SilentlyContinue
$index = Join-Path $pub 'index.php'
(Get-Content $index -Raw).Replace("/../", "/../hasnainlift-app/") | Set-Content $index -Encoding UTF8
# Uploaded files from your local testing are not shipped — upload real ones from Admin > Media on the live site
Get-ChildItem (Join-Path $pub 'uploads') -Force -ErrorAction SilentlyContinue | Where-Object { $_.Name -notin @('.htaccess', '.gitignore') } | Remove-Item -Recurse -Force
New-Item -ItemType Directory -Force -Path (Join-Path $pub 'uploads') | Out-Null

# Database file = tables + the admin account (a new random password is generated each time and shown below)
$adminEmail = 'hasnainlift.bd@gmail.com'
$adminPass  = -join ((48..57) + (97..122) | Get-Random -Count 14 | ForEach-Object { [char]$_ })
$hash = php -r "echo password_hash('$adminPass', PASSWORD_BCRYPT);"
$now  = (Get-Date).ToUniversalTime().ToString('yyyy-MM-dd HH:mm:ss')
$sql  = (Get-Content (Join-Path $root 'deploy\database.sql') -Raw) + "`nINSERT INTO ``users`` (``name``, ``email``, ``password``, ``created_at``, ``updated_at``) VALUES ('Hasnain Lift Admin', '$adminEmail', '$hash', '$now', '$now');`n"
[IO.File]::WriteAllText((Join-Path $out 'database.sql'), $sql, (New-Object Text.UTF8Encoding($false)))
Write-Host ''
Write-Host "ADMIN LOGIN for the live site ->  email: $adminEmail   password: $adminPass   (change it in Admin > Account after the first login)" -ForegroundColor Yellow
Write-Host ''


Write-Host '6/6 Zipping...'
# tar (built into Windows 10/11) makes zips with Linux-style paths and includes hidden files like .env and .htaccess
& "$env:SystemRoot\System32\tar.exe" -a -cf (Join-Path $out 'hasnainlift-app.zip') -C $app .
& "$env:SystemRoot\System32\tar.exe" -a -cf (Join-Path $out 'public_html.zip') -C $pub .
Write-Host "Done. Upload files are in: $out"
