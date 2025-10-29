# ShoppyGlobe

ShoppyGlobe is a **MERN stack e-commerce web application** that allows users to browse, and purchase products online.
It features user authentication, product listings, cart management.

# Github Link

https://github.com/KaranRawat21/ShoppyGlobe-Frontend.git

#Live Preview

https://shoppy-globe-frontend-seven.vercel.app/

# Live Preview

---

## Tech Stack

**Frontend (Client)**

- React.js
- Redux Toolkit (State Management)
- Tailwind CSS (Styling)
- Axios (API Calls)
- React Router DOM (Routing)

**Backend (Server)**

- Node.js
- Express.js
- MongoDB (Mongoose ODM)
- JSON Web Token (Authentication)
- Bcrypt (Password Encryption)

---

## Folder Structure

```
ShoppyGlobe/
│
├── Client/                # Frontend (React App)
│   ├── src/
│   │   ├── components/    # UI components like ProductItem, Navbar, etc.
│   │   ├── pages/         # Main pages (Home, Shop, Blog, etc.)
│   │   ├── redux/         # Redux slices and store setup
│   │   ├── helperFun/     # Helper functions (API calls)
│   │   ├── assets/        # Images and icons
│   │   └── App.jsx        # Root component
│   └── package.json
│
├── Server/                # Backend (Node + Express)
│   ├── Controllers/       # API logic (cartController, userController, etc.)
│   ├── Models/            # MongoDB Schemas (User, Product, Cart)
│   ├── Routes/            # API route definitions
│   ├── Middlewares/       # Token validation and error handling
│   ├── server.js          # App entry point
│   └── package.json
│
└── README.md

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5100
```

Start the frontend:
npm run dev

Start the backend:
npm run dev

_Client runs on:_ **http://localhost:5173** (Vite default)

## Key Features

- **User Authentication** (Login/Signup with JWT)
- **Cart Management** (Add, Increment, Decrement, Remove)
- **Protected Routes** for logged-in users
- **Popup System** (e.g., login required notice)
- **Responsive UI** using Tailwind CSS

---

## API Endpoints Overview

### Cart Routes

| Method | Route                     | Description                  |
| ------ | ------------------------- | ---------------------------- |
| GET    | `/api/cart/`              | Get all items in user's cart |
| POST   | `/api/cart/`              | Add a product to cart        |
| PUT    | `/api/cart/increment/:id` | Increment quantity           |
| PUT    | `/api/cart/decrement/:id` | Decrement quantity           |
| DELETE | `/api/cart/:id`           | Remove specific item         |
| DELETE | `/api/cart/clear`         | Clear all items              |

### Auth Routes

| Method | Route                 | Description         |
| ------ | --------------------- | ------------------- |
| POST   | `/api/users/register` | Register new user   |
| POST   | `/api/users/login`    | Login existing user |

---

## Authentication Flow

1. User registers or logs in via `/api/users/`
2. Backend returns a **JWT token**
3. Token is stored in `localStorage` (`authInfo`)
4. Axios requests include the token in headers:

   ```js
   headers: {
     Authorization: `Bearer ${token}`;
   }
   ```

5. Protected routes verify token via middleware `validateToken.js`

---

## State Management (Redux)

- **Slices:** `productsSlice.js`, `cartSlice.js`, `authSlice.js`, `popupSlice.js`
- **Persistence:** Cart data is stored in localStorage
- **Popup Control:** Global popup managed via Redux (e.g., login required)

---

## Screenshots

## Author

**Karan Rawat**
Haldwani, Uttarakhand, India
MERN Stack Developer
[karansaurabhsingh@gmail.com]

> Made using the MERN Stack
