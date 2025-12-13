# Simple Campaign Manager

A modern email campaign management system built with Laravel and React (Inertia.js). Send email campaigns to your contacts.

## Features

**Campaign Management**
- Create and send email campaigns
- Queue-based email sending
- Track delivery status

**Contact Management**
- Add, edit, delete contacts
- Search and filter contacts

**Dashboard**
- statistics

**Authentication**
- Secure login/registration
- Password reset

## Tech Stack

### Backend
- **Laravel 12** - PHP framework
- **MySQL** - Database
- **Queue System** - Background job processing
- **Service Architecture** - Clean code structure

### Frontend
- **React 18** 
- **Inertia.js** 
- **Shadcn/UI** 
- **TailwindCSS** 
- **Vite**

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

## Project Structure

```
simple-campaign-manager/
├── app/
│   ├── Http/
│   │   ├── Controllers/        
│   │   │   ├── Auth/        
│   │   │   ├── CampaignController.php
│   │   │   ├── ContactController.php
│   │   │   └── DashboardController.php
│   │   └── Requests/        
│   │       ├── Auth/
│   │       ├── StoreCampaignRequest.php
│   │       └── StoreContactRequest.php
│   ├── Services/             
│   │   ├── Auth/
│   │   │   ├── AuthService.php
│   │   │   ├── RegistrationService.php
│   │   │   └── PasswordResetService.php
│   │   ├── CampaignService.php
│   │   ├── ContactService.php
│   │   └── DashboardService.php
│   ├── Jobs/                  
│   │   └── SendCampaignEmail.php
│   ├── Mail/                 
│   │   └── CampaignEmail.php
│   └── Models/               
│       ├── Campaign.php
│       ├── Contact.php
│       ├── CampaignDelivery.php
│       └── User.php
├── resources/
│   ├── js/
│   │   ├── Pages/            
│   │   │   ├── Auth/
│   │   │   ├── Campaigns/
│   │   │   ├── Contacts/
│   │   │   └── Dashboard.jsx
│   │   └── Components/       
│   │       └── ui/           
│   └── views/
│       └── emails/
│           └── campaign.blade.php 
├── routes/
│   └── web.php             
└── database/
    ├── migrations/           
    └── seeders/             
```

### Service-Based Architecture
