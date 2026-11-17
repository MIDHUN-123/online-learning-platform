# Learn Hub – Online Learning & Book Selling Platform

Learn Hub is a web-based platform designed to provide users with an easy way to explore and purchase educational books. It includes user authentication, book management, shopping cart, wallet functionality, and secure online payments.

## 🚀 Features

- User Registration and Login
- OTP Verification
- Google Authentication
- Browse and Explore Books
- Shopping Cart Management
- Wallet Management
- Secure Online Payments using Razorpay
- PDF Invoice Generation
- Admin Management
- Responsive User Interface

## 🛠️ Technologies Used

**Frontend**
- EJS
- HTML5
- CSS3
- Bootstrap
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Authentication & Payments**
- JSON Web Token (JWT)
- Google OAuth
- Razorpay

**Deployment**
- AWS EC2
- Nginx
- PM2

## 📂 Project Structure

```text
Learn-Hub/
│
├── config/
├── controllers/
├── models/
├── routes/
├── middleware/
├── views/
│   ├── User/
│   └── Admin/
├── public/
├── uploads/
├── .env
├── server.js
└── package.json
```

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project

```bash
cd Learn-Hub
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add other credentials required by your Google OAuth, email/OTP and Razorpay configuration.

### 5. Run the Application

```bash
npm start
```

## 🌐 Deployment

The application is deployed using AWS EC2 with:

- Nginx as a reverse proxy
- PM2 for process management

## 👨‍💻 Developer

**Mithun**

Full Stack Developer

GitHub: https://github.com/MIDHUN-123

---

⭐ If you find this project interesting, feel free to explore the repository!
