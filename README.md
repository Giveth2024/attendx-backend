# 🚀 AttendX Backend Server

This is a simple **Express.js** backend used for testing API requests from the AttendX frontend.  
It returns a simple JSON message to confirm the server is running properly.

## 🧩 Features
- Built with **Node.js** and **Express.js**
- Uses **CORS** to allow frontend access
- Returns a JSON response at the root route (`/`)
- Easy to configure and extend

## 📁 Project Structure
backend/
├── server.js
└── package.json

## ⚙️ Installation
1. Navigate to the backend directory:
   ```bash
   cd backend

2. Initialize npm (if not already done):

   ```bash
   npm init -y
   ```

3. Install required dependencies:

   ```bash
   npm install express cors
   ```

## 🚀 Run the Server

```bash
node server.js
```

The server will start on:

```
http://localhost:5000
```

---

## 📡 API Endpoint

| Method | Endpoint | Description                     | Response Example                          |
| ------ | -------- | ------------------------------- | ----------------------------------------- |
| GET    | `/`      | Checks if the server is running | `{ "message": "✅ Server is Running..." }` |

---

## 🧠 Notes

* The server runs on **port 5000** by default.
* CORS is enabled to allow connections from your Next.js frontend.
* To change the port, modify the `PORT` constant in `server.js`.

---

## 🧰 Example Response

```json
{
  "message": "✅ Server is Running..."
}
```

---

## 📜 License

This backend is open-source and free to use for learning or development purposes.

```
