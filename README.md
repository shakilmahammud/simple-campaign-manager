# Simple Campaign Manager

A modern email campaign management system built with Laravel and React (Inertia.js). Send beautiful email campaigns to your contacts with an intuitive interface.

![Campaign Manager](https://img.shields.io/badge/Laravel-12-red) ![React](https://img.shields.io/badge/React-18-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## Features

✨ **Campaign Management**
- Create and send email campaigns
- Beautiful HTML email templates
- Queue-based email sending
- Track delivery status

👥 **Contact Management**
- Add, edit, delete contacts
- Search and filter contacts
- Import/export capabilities
- Bulk operations

📊 **Dashboard**
- Real-time statistics
- Campaign performance metrics
- Recent campaigns overview
- Quick actions

🎨 **Modern UI**
- Clean, professional interface
- Responsive design (mobile, tablet, desktop)
- Toast notifications
- Loading states

🔐 **Authentication**
- Secure login/registration
- Password reset
- Email verification
- Session management

## Tech Stack

### Backend
- **Laravel 12** - PHP framework
- **MySQL** - Database
- **Queue System** - Background job processing
- **Service Architecture** - Clean code structure

### Frontend
- **React 18** - UI library
- **Inertia.js** - SPA without API
- **Shadcn/UI** - Component library
- **TailwindCSS** - Styling
- **Vite** - Build tool

## Installation

### Prerequisites
- PHP 8.2+
- Composer
- Node.js 20.19+ or 22.12+
- MySQL 8.0+

### Step 1: Clone Repository
```bash
git clone <repository-url>
cd simple-campaign-manager
```

### Step 2: Install Dependencies
```bash
# Install PHP dependencies
composer install

# Install JavaScript dependencies
npm install
```

### Step 3: Environment Configuration
```bash
# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate
```

### Step 4: Configure Database
Edit `.env` file:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=campaign_manager
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

Create database:
```bash
mysql -u root -p
CREATE DATABASE campaign_manager;
exit;
```

### Step 5: Run Migrations
```bash
php artisan migrate
```

### Step 6: Seed Database (Optional)
```bash
php artisan db:seed
```

**Default User:**
- Email: `shakil@admin.com`
- Password: `password`

### Step 7: Configure Mail
Edit `.env` for email sending:

**For Testing (Mailtrap):**
```env
MAIL_MAILER=smtp
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_mailtrap_username
MAIL_PASSWORD=your_mailtrap_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="noreply@campaignmanager.test"
MAIL_FROM_NAME="Campaign Manager"
```

**For Production (Gmail):**
```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="your_email@gmail.com"
MAIL_FROM_NAME="Campaign Manager"
```

### Step 8: Build Assets
```bash
# Development
npm run dev

# Production
npm run build
```

### Step 9: Start Application
```bash
# Terminal 1: Start Laravel server
php artisan serve

# Terminal 2: Start queue worker
php artisan queue:work

# Terminal 3 (Optional): Watch assets
npm run dev
```

## Usage

### Access Application
Open browser: `http://localhost:8000`

### Create Campaign
1. Navigate to **Campaigns** → **Create Campaign**
2. Enter subject and message
3. Select recipients
4. Click **Create & Send Campaign**
5. Emails are queued and sent in background

### Manage Contacts
1. Navigate to **Contacts**
2. Click **Add Contact** to create new contact
3. Use search to find contacts
4. Edit or delete contacts as needed

### Quick Add Contact
- On campaign creation page, click **Add Contact** button next to search
- Enter name and email
- Contact is auto-selected for campaign

### Dashboard
- View total contacts, campaigns, emails sent
- See delivery rate percentage
- Browse recent campaigns
- Quick actions for common tasks

## Project Structure

```
simple-campaign-manager/
├── app/
│   ├── Http/
│   │   ├── Controllers/        # Controllers (HTTP layer)
│   │   │   ├── Auth/          # Authentication controllers
│   │   │   ├── CampaignController.php
│   │   │   ├── ContactController.php
│   │   │   └── DashboardController.php
│   │   └── Requests/          # Form validation
│   │       ├── Auth/
│   │       ├── StoreCampaignRequest.php
│   │       └── StoreContactRequest.php
│   ├── Services/              # Business logic
│   │   ├── Auth/
│   │   │   ├── AuthService.php
│   │   │   ├── RegistrationService.php
│   │   │   └── PasswordResetService.php
│   │   ├── CampaignService.php
│   │   ├── ContactService.php
│   │   └── DashboardService.php
│   ├── Jobs/                  # Queue jobs
│   │   └── SendCampaignEmail.php
│   ├── Mail/                  # Email classes
│   │   └── CampaignEmail.php
│   └── Models/                # Database models
│       ├── Campaign.php
│       ├── Contact.php
│       ├── CampaignDelivery.php
│       └── User.php
├── resources/
│   ├── js/
│   │   ├── Pages/             # React pages
│   │   │   ├── Auth/
│   │   │   ├── Campaigns/
│   │   │   ├── Contacts/
│   │   │   └── Dashboard.jsx
│   │   └── Components/        # React components
│   │       └── ui/            # Shadcn/UI components
│   └── views/
│       └── emails/
│           └── campaign.blade.php  # Email template
├── routes/
│   └── web.php               # Application routes
└── database/
    ├── migrations/           # Database migrations
    └── seeders/             # Database seeders
```

## Architecture

### Service-Based Architecture
Controllers delegate business logic to services:
```
Request → Controller → Service → Model → Database
```

### Singleton Services
Auth services registered as singletons for efficiency:
- `AuthService` - Authentication logic
- `RegistrationService` - User registration
- `PasswordResetService` - Password reset

### Request Validation
Validation logic in dedicated Request classes:
- `LoginRequest` - Login validation
- `RegisterRequest` - Registration validation
- `StoreCampaignRequest` - Campaign validation
- `StoreContactRequest` - Contact validation

### Queue System
Email sending is asynchronous using Laravel queues:
1. Campaign created
2. Emails queued in `jobs` table
3. Queue worker processes jobs
4. Emails sent in background

## Development

### Running Tests
```bash
# Run all tests
php artisan test

# Run specific test
php artisan test --filter CampaignTest
```

### Code Quality
```bash
# PHP CS Fixer
./vendor/bin/php-cs-fixer fix

# PHPStan
./vendor/bin/phpstan analyse
```

### Database Commands
```bash
# Reset database
php artisan migrate:fresh --seed

# Rollback migration
php artisan migrate:rollback

# Check migration status
php artisan migrate:status
```

### Clear Caches
```bash
php artisan config:clear
php artisan cache:clear
php artisan view:clear
php artisan route:clear
```

## Troubleshooting

### Queue Jobs Not Processing
```bash
# Restart queue worker
php artisan queue:restart
php artisan queue:work

# Check failed jobs
php artisan queue:failed

# Retry failed jobs
php artisan queue:retry all
```

### Email Not Sending
1. Check `.env` mail configuration
2. Verify queue worker is running
3. Check `storage/logs/laravel.log` for errors
4. Test with Mailtrap first

### Assets Not Loading
```bash
npm run build
php artisan view:clear
```

### Permission Issues
```bash
chmod -R 775 storage bootstrap/cache
```

## Production Deployment

### Environment
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com
```

### Optimize
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
npm run build
```

### Queue Worker (Supervisor)
Create `/etc/supervisor/conf.d/campaign-manager.conf`:
```ini
[program:campaign-manager-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /path/to/artisan queue:work --sleep=3 --tries=3
autostart=true
autorestart=true
user=www-data
numprocs=2
redirect_stderr=true
stdout_logfile=/path/to/storage/logs/worker.log
```

### Web Server (Nginx)
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /path/to/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
        fastcgi_hide_header X-Powered-By;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is open-source software licensed under the MIT license.

## Support

For issues or questions:
- Open an issue on GitHub
- Check documentation
- Review code comments

## Credits

Built with:
- [Laravel](https://laravel.com)
- [React](https://react.dev)
- [Inertia.js](https://inertiajs.com)
- [Shadcn/UI](https://ui.shadcn.com)
- [TailwindCSS](https://tailwindcss.com)

---

Made with ❤️ for email campaign management
