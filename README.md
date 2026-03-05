# Simple Login Application (React + Node.js)

## Project Overview

This project is a simple **Login Application** built using:

* **React.js** for the frontend
* **Node.js + Express.js** for the backend

The application allows users to log in using a username and password.
If the credentials are correct, the user is redirected to a **Welcome Page**.
If the credentials are incorrect, an **error message** is displayed.

---

# Features

* Login form with **username and password**
* Backend API to validate login
* Redirect to **Welcome Page** after successful login
* Display error message for incorrect credentials
* **Username remembered using localStorage**
* Uses **React Hooks**
* Uses **Bootstrap for UI styling**

---

# Technologies Used

Frontend:

* React.js
* Axios
* Bootstrap
* React Router

Backend:

* Node.js
* Express.js
* CORS
* Body Parser

---

# Project Structure

login-app
│
├── backend
│   └── server.js
│
└── frontend
└── src
├── App.js
├── Login.js
├── Welcome.js
└── index.js

---

# Installation Steps

## 1. Clone or Download the Project

```
git clone <repository-url>
```

or download the ZIP file.

---

# Backend Setup

Navigate to backend folder:

```
cd backend
```

Install dependencies:

```
npm install
```

Run the backend server:

```
node server.js
```

The server will start on:

```
http://localhost:5000
```

---

# Frontend Setup

Navigate to frontend folder:

```
cd frontend
```

Install dependencies:

```
npm install
```

Run the React application:

```
npm start
```

The application will run on:

```
http://localhost:3000
```

---

# Login Credentials

Use the following credentials to log in:

Username:

```
admin
```

Password:

```
admin
```

---

# How It Works

1. User enters username and password.
2. React sends a **POST request** to the backend API `/login`.
3. Backend checks credentials.
4. If valid:

   * Status **200** is returned.
   * User is redi
