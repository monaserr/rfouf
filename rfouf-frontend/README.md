<div align="center">

# 📚 Rfouf — رفوف
### Arabic Online Bookstore — Full Stack Web App

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat&logo=firebase&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)

</div>

---

## 🌟 Overview

**Rfouf (رفوف)** is a full-featured Arabic e-commerce bookstore built with a modern web stack. It supports RTL Arabic UI, real-time data, user authentication, and a complete admin panel — all in a clean, responsive design.

> 🔗 **Backend Repo:** [rfouf-backend](https://github.com/monaserr/rfouf-backend)

---

## ✨ Features

### 🛍️ Store
- Browse books by genre with real-time filtering
- Search by title or author
- Book detail modal with description
- Add to cart with quantity control
- Promo/discount code support

### 🔐 Authentication
- Email/password login & registration
- Google Sign-In (OAuth)
- Password reset via email
- JWT-based session (backend)

### 🛒 Checkout
- Multi-step checkout flow (Delivery → Payment → Confirm)
- Shipping cost per Egyptian governorate (27 governorates)
- Vodafone Cash payment with contact info
- Order confirmation + EmailJS receipt

### 📦 Client Dashboard
- View all personal orders with status tracking
- Wishlist management
- Profile editing (name, phone, address)

### 🔧 Admin Panel
- Real-time dashboard with revenue & order stats
- Add / edit / delete books with image URL
- Manage all orders (update status, confirm payment, delete)
- Shipping price editor per governorate
- Promo code management

---

## 🗂️ Project Structure

```
rfouf-frontend/
├── index.html        # App shell & all page markup
├── style.css         # Design system, theming (light/dark), responsive layout
├── app.js            # Firebase init, auth, store logic, cart, checkout, admin
├── .gitignore
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (RTL/Arabic) |
| Styling | Vanilla CSS with CSS Variables (light/dark theme) |
| Logic | Vanilla JavaScript (ES Modules) |
| Auth | Firebase Authentication |
| Database | Cloud Firestore (real-time) |
| Email | EmailJS |
| Backend | Node.js + Express + MongoDB Atlas *(separate repo)* |

---

## 🚀 Getting Started

### Prerequisites
- A Firebase project with Firestore & Authentication enabled
- EmailJS account (for order confirmation emails)

### Setup

1. Clone the repo:
```bash
git clone https://github.com/monaserr/rfouf-frontend.git
cd rfouf-frontend
```

2. Open `app.js` and replace the Firebase config with your own:
```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  ...
};
```

3. Open `index.html` in a browser or use Live Server.

---

## 📱 Screenshots

> *Coming soon*

---

## 👤 Author

**Mohammed** — Computing & Bioinformatics Engineering Student  
GitHub: [@monaserr](https://github.com/monaserr)

---

<div align="center">
  Made with ❤️ · رفوف — اكتشف عالمك من الكتب
</div>
