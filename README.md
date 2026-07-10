# ⚙️ ORVICO Backend

ORVICO Backend is the RESTful API powering the ORVICO platform, a freelance marketplace connecting customers with skilled craftsmen and service providers.

The backend is responsible for authentication, user management, service management, file uploads, email services, and secure communication between the frontend and the database.

---

# ✨ Features

* 🔐 JWT Authentication
* 👤 User Registration & Login
* 🔑 Password Hashing with Bcrypt
* 👨‍🔧 Service Provider Management
* 📂 Service Categories
* 📤 File & Image Upload
* 📧 Email Integration
* 🛡️ Protected API Routes
* 📄 Swagger API Documentation
* 🌐 RESTful API
* ⚡ Express Middleware
* 🗄️ MongoDB Database Integration
* 🌍 CORS Support
* 🔒 Environment Variables

---

# 🛠️ Tech Stack

## Runtime

* Node.js

## Framework

* Express.js

## Database

* MongoDB
* Mongoose

## Authentication & Security

* JSON Web Token (JWT)
* Bcrypt

## File Handling

* Multer
* Formidable

## Email Service

* Nodemailer

## Documentation

* Swagger UI Express
* Swagger JSDoc

## Utilities

* UUID
* Dotenv
* CORS

---

# 📂 Project Structure

```text
project/
│── controllers/
│── routes/
│── models/
│── middleware/
│── config/
│── uploads/
│── swagger/
│── index.js
```

> Folder names may vary depending on the project structure.

---

# 🔐 Authentication

Authentication is implemented using **JWT (JSON Web Tokens)**.

The authentication flow includes:

* User Registration
* User Login
* Password Encryption
* Token Generation
* Protected Routes
* Authorization Middleware

Passwords are securely hashed using **bcrypt** before being stored in MongoDB.

---

# 🗄️ Database

The backend uses **MongoDB** with **Mongoose** for data modeling.

Example collections include:

* Users
* Service Providers
* Services
* Categories
* Contact Requests

---

# 📤 File Upload

The API supports uploading files and images using:

* Multer
* Formidable

This allows users and service providers to upload profile images or service-related files.

---

# 📧 Email Service

Email functionality is powered by **Nodemailer**.

Typical use cases include:

* Contact Messages
* Notifications
* Verification Emails (if implemented)

---

# 📄 API Documentation

Swagger is integrated for interactive API documentation.

It provides:

* Available Endpoints
* Request Parameters
* Response Formats
* API Testing Interface

---

# 🔗 Main API Features

* Authentication
* User Management
* Service Management
* Categories
* Profile Management
* File Upload
* Contact Requests

---

# 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/AhmedFathy114/ORVICO-BACK-END.git
```

Navigate into the project:

```bash
cd ORVICO-BACK-END
```

Install dependencies:

```bash
npm install
```

Create a **.env** file.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
EMAIL_USER=your_email
EMAIL_PASS=your_password
```

Start the server:

```bash
npm start
```

---

# 📡 API Base URL

```text
http://localhost:5000/
```

---

# 🔮 Future Improvements

* Refresh Tokens
* Role-Based Authorization
* Rate Limiting
* Logging System
* Cloud Image Storage
* Unit Testing
* Docker Support
* CI/CD Pipeline

---
