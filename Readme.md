# 🔐 OTP Authentication System

A backend authentication system built using **Node.js, Express.js, MongoDB, and JWT**. This project focuses on implementing secure user authentication, password hashing, email OTP verification, and token-based session management.

The goal of this project is to understand how authentication systems work internally and how to build them using industry-standard backend practices.

## 🚀 Technologies Used

- **Node.js** – JavaScript runtime.
- **Express.js** – Backend framework for REST APIs.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling.
- **JWT (JSON Web Token)** – Token-based authentication.
- **Bcrypt** – Password and OTP hashing.
- **Nodemailer** – Sending OTP emails.
- **Cookie Parser** – Managing authentication cookies.
- **Dotenv** – Managing environment variables.
- **Morgan** – HTTP request logging.

## 📌 Features & Implementation

### 1. User Authentication
- User signup and login functionality.
- User data stored in MongoDB.
- Password hashing using bcrypt.
- Duplicate user validation.
- Input validation and error handling.

### 2. JWT Authentication
- Access token generation.
- Refresh token implementation.
- Separate JWT secrets for access and refresh tokens.
- HTTP-only cookies for token storage.
- Token expiration management.

### 3. Email OTP Verification
- Generate a 6-digit OTP.
- Send OTP to the user's email using Nodemailer.
- Store OTP information in MongoDB.
- Hash OTP using bcrypt before storing it.
- Set OTP expiration time.
- Verify submitted OTP using `bcrypt.compare()`.
- Delete OTP after successful verification.
- Reject expired or incorrect OTPs.

### 4. Refresh Token Management
- Store refresh token information in MongoDB.
- Hash refresh tokens before database storage.
- Maintain token expiration.
- Implement token rotation functionality.

## 🧠 Important Concepts Learned

During this project, I worked with:

- Express middleware and routing.
- MVC architecture and controller logic.
- Async/await and error handling.
- MongoDB schemas and Mongoose models.
- Password hashing and verification.
- JWT signing and verification.
- Access token vs refresh token.
- HTTP-only cookies.
- Email integration using SMTP.
- OTP generation and expiration.
- Secure token storage.
- Environment variable management.
- REST API testing using Postman.

## 📂 Project Structure
