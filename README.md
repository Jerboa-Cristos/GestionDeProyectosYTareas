# Project & Task Management App

A full-stack web application for managing software projects with a simplified **Scrum** workflow: projects are split into sprints, sprints into tasks, and tasks move across a **Kanban board**. Three user roles — Administrator, Product Owner and Developer — each get their own interface and permissions.

Built with a **Laravel 12 REST API** and a **React 19** single-page frontend.

![Laravel](https://img.shields.io/badge/Laravel-12-FF2D20?logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Laravel_Sail-2496ED?logo=docker&logoColor=white)

> The user interface is in Spanish.

## Demo

[![Watch the full demo on YouTube](https://img.youtube.com/vi/WY3IRlxf-bo/hqdefault.jpg)](https://youtu.be/WY3IRlxf-bo)

**▶ [Watch the full walkthrough on YouTube](https://youtu.be/WY3IRlxf-bo)**

![App preview](docs/WebProject.gif)

## Features

### Administrator
- Create, edit and delete users of every role
- Filter users by role, search by name or email, paginated list
- Safeguards: an administrator cannot delete their own account or change their own role

### Product Owner
- Dashboard with charts: tasks by status, tasks by type, upcoming deadlines and latest changes
- Full CRUD for **projects**, **sprints** and **tasks**
- Assign tasks to developers, with type (Backend, Frontend, Design, Deployment, Testing) and deadline
- **Kanban board** per sprint with drag & drop, search and a "complete sprint" action
- Comment on tasks

### Developer
- Personal dashboard with task statistics
- **Kanban board** with drag & drop to update task status, filtered by sprint
- "My tasks" list with search
- Task detail page with a **comment section**

### Common
- Single login page for all roles, with token-based authentication (**Laravel Sanctum**) and a separate guard per role
- Editable user profile
- Toast notifications and clear validation messages
- Live character counters on text fields
- Lazy-loaded pages with a loading screen
- Responsive layout for desktop, tablet and mobile

## Tech stack

| Layer | Technologies |
|---|---|
| **Backend** | PHP 8.2+, Laravel 12, Laravel Sanctum, Eloquent ORM |
| **Frontend** | React 19, Vite, React Router 7, Axios, Tailwind CSS 4, Recharts, @hello-pangea/dnd, react-hot-toast, lucide-react |
| **Database** | MySQL 8.4 |
| **Environment** | Docker via Laravel Sail, phpMyAdmin |

## Architecture

The repository contains two independent applications that communicate over a JSON REST API:

```
GestionDeProyectosYTareas/
├── GestionDeProyectosYTareas/   # Laravel 12 REST API
│   ├── app/Http/Controllers/    # API controllers (auth per role, projects, sprints, tasks, comments)
│   ├── app/Http/Middleware/     # Role middleware (admin, product owner, developer)
│   ├── app/Models/              # Eloquent models
│   ├── database/migrations/
│   ├── database/seeders/        # Demo data
│   └── routes/api.php
└── ReactGestionDeProyectos/     # React + Vite SPA
    └── src/
        ├── pages/               # Pages grouped by role and entity
        ├── Layout/              # Reusable components (menus, Kanban, comments…)
        ├── services/            # Axios API calls
        └── Context/             # React Context
```

### Data model

```mermaid
erDiagram
    ADMINISTRADOR ||--o{ PRODUCT_OWNER : creates
    ADMINISTRADOR ||--o{ DESARROLLADOR : creates
    PRODUCT_OWNER ||--o{ PROYECTO : owns
    PROYECTO ||--o{ SPRINT : contains
    PROYECTO |o--o{ DESARROLLADOR : "is assigned"
    SPRINT ||--o{ TAREA : contains
    DESARROLLADOR ||--o{ TAREA : "works on"
    TAREA ||--o{ COMENTARIO : has
```

Comments use a polymorphic author, so both Product Owners and Developers can write them.

## Getting started

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (on Windows, with WSL 2)
- PHP 8.2+ and [Composer](https://getcomposer.org/)
- [Node.js](https://nodejs.org/) 20+

### 1. Backend (Laravel API)

```bash
cd GestionDeProyectosYTareas
cp .env.example .env
```

Set the database connection in `.env` so it points to the Sail MySQL container:

```env
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=gestion_proyectos
DB_USERNAME=sail
DB_PASSWORD=password
```

Then install dependencies, start the containers and create the database with demo data:

```bash
composer install
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate --seed
```

- API: `http://localhost/api`
- phpMyAdmin: `http://localhost:8080`

### 2. Frontend (React)

```bash
cd ReactGestionDeProyectos
npm install
npm run dev
```

Open the URL printed by Vite. Sail already forwards port `5173`, so the frontend usually starts on `http://localhost:5174`.

The API base URL is set in `src/api/rutaApi.jsx`.

### Demo accounts

The seeders create one account per role (password for all: `password123`):

| Role | Email |
|---|---|
| Administrator | `admin@demo.com` |
| Product Owner | `po@demo.com` |
| Developer | `dev@demo.com` |

They also create a demo project with a sprint, tasks and two more developers (`dev1@demo.com`, `dev2@demo.com`). To reset the database to this state:

```bash
./vendor/bin/sail artisan migrate:fresh --seed
```

## Project history

### Phase 1: team project (December 2025 – June 2026)

The project started as a three-person team. The third member left after the initial setup, and the rest of the application, including its design, was built by two developers who split the work by user role:

**Cristina** ([@Jerboa-Cristos](https://github.com/Jerboa-Cristos)): Administrator and Developer modules, front to back
- Database schema and Eloquent models for developers, tasks, task states and comments
- Administrator: user management with creation, editing, role filters, search and pagination
- Developer: dashboard, "My tasks", Kanban board with drag & drop and sprint filter, task context (React Context)
- Comment system (backend and frontend)
- Unified login for all roles
- UX across the app: toast notifications, loading screen with lazy loading, password visibility toggle, tablet responsive review, Spanish texts and error messages

**Melissa** ([@merymelissa](https://github.com/merymelissa)): Product Owner module and authentication
- Database schema and models for Product Owners, projects and sprints
- Authentication: Sanctum guards and providers, login and profile controllers for the three roles, role middleware
- Product Owner: CRUD for projects, sprints and tasks (backend and frontend)
- First version of the Product Owner Kanban board and dashboard, responsive layout

### Phase 2: refactor and polish (November – December 2026)

After the team phase ended, Cristina continued the project on her own to bring it to portfolio quality:
- Redesigned the Product Owner area to match the rest of the app, with a shared side menu
- Dashboard charts with Recharts and drag & drop on the Product Owner Kanban board
- Context menus, "go back" buttons, toast notifications and consistent error handling for the Product Owner
- Backend refactor and database corrections; demo seeders with ready-to-use accounts
- Product Owners can now comment on tasks
- Administrator safeguards (no self-deletion or self role change)
- Live character counters on text fields and date handling fixes in edit forms

## Possible improvements

- Role-based route protection on the frontend and ownership checks (Laravel Policies) on every resource
- Centralised authentication state (`AuthContext`) and an Axios interceptor for the token
- Automated tests (PHPUnit feature tests for the API)
- Public deployment with a scheduled monthly reset of the demo data
