# Backend Walkthrough

The backend for your website has been successfully set up using Node.js, Express, and MongoDB.

## Features Implemented
- **Authentication**: User registration, login, and logout (JWT-based).
- **Projects**: CRUD operations for managing portfolio projects.
- **News**: CRUD operations for news & insights.
- **Contact**: Contact form submission and admin management.

## Setup Instructions

1.  **Dependencies**: Dependencies are already installed.
2.  **Environment Variables**: A `.env` file has been created with default values.
    - `PORT`: 5000
    - `MONGO_URI`: `mongodb://localhost:27017/bitsynk`
    - `JWT_SECRET`: `bitsynk_secret_key_123` (Change this for production!)
3.  **Run Server**:
    - Development: `npm run dev` (Uses nodemon for auto-restart)
    - Production: `npm start`

## API Endpoints & Payloads

### Auth
**POST** `/api/auth/register` - Register a new admin user.
```json
{
  "username": "admin",
  "email": "admin@example.com",
  "password": "securepassword"
}
```

**POST** `/api/auth/login` - Login to get a JWT token.
```json
{
  "email": "admin@example.com",
  "password": "securepassword"
}
```
*Response includes `token`. Store this for protected requests.*

**POST** `/api/auth/logout` - Logout (Client-side clear).
*No payload required.*

---

### Projects
**GET** `/api/projects` - Get all projects (Public).
**GET** `/api/projects/:id` - Get project details (Public).

**POST** `/api/projects` - Create project (Protected).
*Headers: `Authorization: Bearer <token>`*
```json
{
  "title": "Modern E-commerce",
  "category": "Web Development", 
  "image": "https://example.com/image.png",
  "description": "A full-stack e-commerce solution...",
  "link": "https://live-site.com"
}
```
*Categories: 'All Work', 'UI/UX Design', 'Web Development', 'Branding'*

**PUT** `/api/projects/:id` - Update project (Protected).
*Headers: `Authorization: Bearer <token>`*
*Payload: Same as POST (all fields optional)*

**DELETE** `/api/projects/:id` - Delete project (Protected).
*Headers: `Authorization: Bearer <token>`*

---

### News & Insights
**GET** `/api/news` - Get all news (Public).
**GET** `/api/news/:id` - Get news details (Public).

**POST** `/api/news` - Create news (Protected).
*Headers: `Authorization: Bearer <token>`*
```json
{
  "title": "Tech Trends 2024",
  "content": "Deep dive into AI...",
  "image": "https://example.com/news-cover.png",
  "author": "Jane Doe",
  "mins": 5
}
```
*Note: `mins` (estimated reading time in minutes) is optional. If not provided, it will be automatically calculated based on the content length.*

**PUT** `/api/news/:id` - Update news (Protected).
*Headers: `Authorization: Bearer <token>`*
*Payload: Same as POST (all fields optional)*

**DELETE** `/api/news/:id` - Delete news (Protected).
*Headers: `Authorization: Bearer <token>`*

---

### Contact
**POST** `/api/contact` - Submit contact form (Public).
```json
{
  "name": "Potential Client",
  "email": "client@company.com",
  "phone": "+1234567890",
  "projectType": "web dev",
  "timeline": "3-6",
  "contactPreference": "email",
  "description": "Looking for a website..."
}
```
*Enums:*
- *projectType: 'web dev', 'mobile app', 'Ui/ux', 'branding'*
- *timeline: '1-2', '3-6', '6+'*
- *contactPreference: 'email', 'phone', 'either'*

**GET** `/api/contact` - Get all submissions (Protected).
*Headers: `Authorization: Bearer <token>`*

**GET** `/api/contact/:id` - Get submission details (Protected).
*Headers: `Authorization: Bearer <token>`*

## Verification Results
- **Server Startup**: Verified. Server starts on port 5000.
- **Database Connection**: Verified. Connects to `mongodb://localhost:27017/bitsynk`.
