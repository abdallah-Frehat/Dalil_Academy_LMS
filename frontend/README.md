# Dalil Academy LMS

The website and admin area of Dalil Academy, built with Angular 22. It needs the `DalilAcademy` API to show courses,
log users in and take payments.

## Requirements

- Node.js 22.22.3 or later in version 22, 24.15 or later in version 24, or 26 and later
- The DalilAcademy API running on `https://localhost:7012` (its README explains the setup)

## Run it locally

1. Start the API with its `https` profile. If the browser has never trusted the .NET certificate, run
   `dotnet dev-certs https --trust` once.
2. In this folder:

```powershell
npm install
```

```powershell
npm start
```

3. Open `http://localhost:4200`. If `ng serve` offers another port, an older copy is still running:
   close it and use 4200, because PayPal returns to that address.

After a change to `angular.json`, stop `npm start` and run it again.

## Pages

| Address | What it does | Access |
| --- | --- | --- |
| `/` | Home, tracks and latest courses | Public |
| `/courses` | Search and filter by track or price | Public |
| `/courses/:id` | Course details and enrollment | Public |
| `/cart` | Cart and saved courses | Public |
| `/pricing`, `/about`, `/contact` | Information and contact form | Public |
| `/login`, `/register` | Log in, create a student account | Public |
| `/my-courses` | Enrollments and payment history | Logged in |
| `/checkout/return` | Confirms the payment after PayPal | Logged in |
| `/admin/dashboard`, `/admin/reports` | Totals, top courses and payments | Admin |
| `/admin/courses`, `/admin/instructors` | Add, edit and delete | Admin |
| `/admin/students`, `/admin/messages` | Registered students, contact messages | Admin |

To add a course, add its instructor first. The Lessons and Reviews tabs are placeholders; the API does not store
lessons or reviews yet.

## Code layout

| Folder | Contains |
| --- | --- |
| `src/app/Core` | API services, guards, the token interceptor, learning tracks |
| `src/app/Pages` | One folder per page, with the admin area in `Pages/Admin` |
| `src/app/Shared` | Reusable components, directives and validators |
| `src/app/services` | Cart, favorites and students |
| `src/app/Models` | Types that match the API responses |
| `src/styles.css` | Colours, buttons, forms and tables used everywhere |

## Tests and build

```powershell
npx ng test --no-watch
```

```powershell
npm run build
```

`npm run serve:ssr:Dalil_Academy_LMS` serves the finished build on `http://localhost:4000`.

## Before deploying

- Set the API address in `src/environments/environment.ts`.
- Add the site's domain to `allowedHosts` in `angular.json`.
- Set `Frontend:BaseUrl` in the API to the site's address.
