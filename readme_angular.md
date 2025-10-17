Task Manager (Angular Project)

Hey there!
This is my **Task Manager** web app built using **Angular 20**, **Bootstrap 5**, and **LocalStorage**.  
It’s a small but complete project where users can **log in, manage tasks, edit profiles, and use admin controls** — all inside a clean and responsive UI.

---

## Features

### Authentication System
- Login, Register, and Forgot Password pages  
- Validation for emails, passwords, and duplicate accounts  
- Default seeded admin:
  - **Email:** `Kartik@angular.com`  
  - **Password:** `Kartik@123`  
- Admin auto-created if missing in LocalStorage

### User Roles
- **Admin** — Can view all users, delete/edit users, and see dashboard stats  
- **Regular User** — Can only manage their own tasks and profile

###  Task Management
- Add, edit, view, and delete tasks  
- Task priority levels: Low / Medium / High  
- Prevents setting past due dates  
- Pagination: 3 tasks per page  

###  Profile Management
- View and update personal info  
- Change password  
- Delete account (also deletes from LocalStorage)

###  Navigation & Guards
- Role-based navbar (Admin/User)  
- AuthGuard for protected routes  
- AdminGuard for admin-only routes  

---

##  Tech Stack

| Tool | Purpose |
|------|----------|
| **Angular 20** | Main framework |
| **Bootstrap 5** | Styling and layout |
| **LocalStorage** | Data persistence |
| **TypeScript** | Logic and structure |
| **Routing + Guards** | Access control |

---

##  Folder Structure

```
src/
 ├── app/
 │   ├── admin/
 │   ├── authorization/
 │   ├── profile/
 │   ├── shared/
 │   ├── tasks/
 │   ├── services/
 │   └── guards/
 ├── assets/
 ├── environments/
 └── main.ts
```

---

##  Setup & Run

1. Clone the repository:
   ```bash
   git clone 
   ```
2. Go into the project folder:
   ```bash
   cd angular-task-manager
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the app:
   ```bash
   ng serve
   ```
5. Open your browser at:
   ```
   http://localhost:4200/
   ```

---

##  Tests

So far, three unit tests are successfully running:
- `LoginComponent`
- `AuthService`
- `AppModule`

---

##  Admin Dashboard Overview

- Shows total users and total tasks  
- Displays latest 3 user activities  
- Includes user management with pagination  

