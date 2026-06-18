# SportsBook — Angular Frontend

Angular 17 frontend for the Sports Field Booking microservices backend.

## Architecture Overview

```
Browser
  └── Angular (port 4200)
        └── Spring Cloud Gateway (port 8080)
              ├── /auth/**       → Auth Server  (port 8084) [PUBLIC]
              ├── /api/fields/** → Field Server (port 8081) [JWT required]
              ├── /api/bookings/**→ Booking Server (port 8082) [JWT required]
              └── /weather/**    → Weather Server (port 8083) [JWT required]
```

## Prerequisites

- Node.js 18+ and npm 9+
- Angular CLI 17: `npm install -g @angular/cli`
- All backend microservices running (start Eureka first, then Gateway)

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start the dev server
```bash
ng serve
```
Open [http://localhost:4200](http://localhost:4200)

### 3. First-time backend setup
1. Visit `http://localhost:4200/setup-admin` to create the first admin
2. Log in at `/login` with your admin credentials
3. Create some sports fields at `/fields`
4. Start making bookings!

## Project Structure

```
src/app/
├── core/
│   ├── guards/
│   │   ├── auth.guard.ts          # Redirects unauthenticated users → /login
│   │   └── admin.guard.ts         # Restricts ROLE_ADMIN-only routes
│   ├── interceptors/
│   │   └── jwt.interceptor.ts     # Attaches Bearer token to all requests
│   └── services/
│       ├── auth.service.ts        # Login, register, JWT storage
│       ├── field.service.ts       # CRUD for SportField
│       ├── booking.service.ts     # Create bookings, view reservations
│       └── weather.service.ts     # Weather check endpoint
├── models/
│   ├── user.model.ts              # UserCredential, LoginRequest
│   ├── field.model.ts             # SportField
│   └── booking.model.ts           # Booking
├── pages/
│   ├── login/                     # Sign-in page
│   ├── register/                  # User registration
│   ├── fields/
│   │   ├── field-list/            # Browse all fields (with Book/Edit/Delete)
│   │   └── field-form/            # Create or edit a field (admin only)
│   ├── bookings/
│   │   ├── booking-form/          # Create a booking with field + time selection
│   │   └── booking-view/          # Hour-by-hour reservation timeline
│   └── admin/
│       ├── setup-admin.component  # One-time first-admin bootstrap
│       └── user-management/       # Register admins, toggle user status
└── shared/
    └── components/
        └── navbar/                # Sticky navigation bar
```

## API Endpoints Used

### Auth (Public — no JWT needed)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/register/first-admin` | One-time first admin setup |
| POST | `/auth/register/admin` | Register admin (admin JWT required) |
| POST | `/auth/token` | Login — returns JWT |

### Fields (Protected — JWT required)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/fields` | List all fields |
| GET | `/api/fields/{id}` | Get field by ID |
| POST | `/api/fields` | Create field (admin) |
| PUT | `/api/fields/{id}` | Update field (admin) |
| DELETE | `/api/fields/{id}` | Delete field (admin) |

### Bookings (Protected — JWT required)
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings/view/{fieldId}?date=YYYY-MM-DD` | View reservations |

### Weather (Protected — JWT required)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/weather/check?lat=&lon=` | GOOD/BAD weather check |

## Environment Configuration

Edit `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080'  // ← Your Gateway URL
};
```

## Key Features

- **JWT Authentication** — stored in localStorage, auto-attached via HTTP interceptor
- **Role-based access** — ROLE_USER can view/book; ROLE_ADMIN can also manage fields and users
- **Booking conflict detection** — 409 error clearly shown
- **Weather guard** — 422 error shown for outdoor fields in bad weather
- **Hour timeline view** — visual 24-hour slot grid showing booked/available/past slots
- **Lazy loading** — all routes use dynamic imports for optimal bundle size
- **Reactive forms** — validation with inline error messages

## Build for Production

```bash
ng build --configuration production
```
Output goes to `dist/sports-booking-frontend/browser/`. Serve it with any static file server.
