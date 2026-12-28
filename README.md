# 🔗 URL Shortener

A URL Shortener web application built using Node.js, Express.js, MongoDB, and EJS. It allows users to convert long URLs into short, shareable links and track link visits through click analytics.

## 🚀 Features

- **URL Shortening:** Generate unique short URLs from long links.
- **URL Redirection:** Redirect users to the original URL using the generated short link.
- **User Authentication:** User signup and login functionality.
- **Password Security:** Secure password handling using authentication utilities.
- **Click Analytics:** Track the number of visits to shortened URLs.
- **Visit History:** Store timestamps of URL visits.
- **Dynamic Views:** Render pages using EJS templates.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side templating |
| JavaScript | Application logic |

## 📁 Project Structure

```text
ShortUrl/
│
├── controllers/
│   ├── url.js
│   └── user.js
│
├── middleware/
│   └── auth.js
│
├── models/
│   ├── url.js
│   └── user.js
│
├── routes/
│   ├── staticRouter.js
│   ├── url.js
│   └── user.js
│
├── service/
│   └── auth.js
│
├── views/
│   ├── home.ejs
│   ├── login.ejs
│   └── signup.ejs
│
├── connect.js
├── index.js
├── package.json
└── .gitignore
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone <YOUR_REPOSITORY_URL>
```

**2. Navigate to the project directory**

```bash
cd ShortUrl
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory and add the required configuration values used by the application, such as your MongoDB connection string and authentication secret.

**5. Start the application**

Run the start command defined in `package.json`.

## 🔄 How It Works

1. User submits a long URL.
2. The application generates a unique short ID.
3. The original URL and short ID are stored in MongoDB.
4. When someone visits the short URL, the application finds the original URL.
5. The visit is recorded and the user is redirected.
6. Analytics can be used to view total clicks and visit history.

## 🗄️ Database Models

- **User Model:** Stores user-related information.
- **URL Model:** Stores the short ID, original URL, and visit history.

## 🧪 API Testing

The backend APIs can be tested using Postman by sending HTTP requests with the appropriate methods, routes, and request bodies.

## 👨‍💻 Project Highlights

- RESTful API development
- MongoDB database integration
- URL redirection mechanism
- User authentication
- Click tracking and analytics
- MVC-based project structure

---
