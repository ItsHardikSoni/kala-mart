# 🛍️ Kala-Mart – D2C E-Commerce Marketplace

**Kala-Mart** is a Direct-to-Consumer (D2C) e-commerce marketplace designed to connect customers directly with sellers and provide a smooth, secure, and user-friendly online shopping experience.

The platform focuses on simplifying online shopping through a modern interface, efficient product management, and a scalable backend architecture.

---

## 🚀 Features

- 🛒 **Product Marketplace** – Browse and explore products.
- 🔐 **User Authentication** – Secure user registration and login.
- 👤 **User Management** – Manage customer accounts and profiles.
- 🔎 **Product Discovery** – Find products through an organized marketplace.
- 🗄️ **Database Management** – Store and manage application data.
- 📱 **Responsive Design** – Optimized for desktop, tablet, and mobile devices.
- ⚡ **Modern UI** – Clean and interactive shopping experience.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| Tailwind CSS | UI styling |
| Node.js | Backend development |
| Supabase | Backend services |
| PostgreSQL | Relational database |
| Supabase Auth | User authentication |
| Git & GitHub | Version control |

---

## 📂 Project Structure

```text
kala-mart/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

*Note: Adjust the folder structure to match your actual repository.*

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/itshardiksoni/kala-mart.git
```

```bash
cd kala-mart
```

### 2. Setup the application

```bash
npm install
```

Create a `.env` file in the repository root using `.env.example` as a template:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-publishable-or-anon-key
```

Start the development server:

```bash
npm run dev
```

For Vercel deployments, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Project Settings → Environment Variables**. Enable them for each environment you deploy (Production, Preview, and/or Development), then trigger a new deployment so Vite can include them in the built client.

These `VITE_` variables are included in browser code. Use only the Supabase publishable/anon key here; never use the `service_role` key in a frontend environment variable.

### 3. Setup Backend

Open another terminal:

```bash
cd backend
npm install
```

Configure your backend environment variables in `.env`:

```env
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

Start the backend:

```bash
npm start
```

**Security Note:** Never expose your Supabase service role key in frontend code or commit environment files to GitHub.

---

## 🗄️ Database

Kala-Mart uses **Supabase PostgreSQL** for relational data storage and management.

Supabase provides:
- PostgreSQL database.
- Authentication services.
- Database APIs.
- Row Level Security (RLS).
- Scalable backend infrastructure.

---

## 🔒 Environment Variables

Make sure to configure your environment variables before running the project.

Never commit `.env` files or sensitive credentials to GitHub.

---

## 🌱 Future Enhancements

- [ ] Shopping cart and checkout system.
- [ ] Online payment gateway integration.
- [ ] Order tracking and management.
- [ ] Wishlist functionality.
- [ ] Product ratings and reviews.
- [ ] Seller dashboard.
- [ ] Admin dashboard.
- [ ] Product recommendations.
- [ ] Order notifications.

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for
the development workflow and pull request guidelines.

1. Fork this repository.
2. Create a new branch.

```bash
git checkout -b feature/your-feature-name
```

3. Make your changes.
4. Commit your changes.

```bash
git commit -m "Add: your feature description"
```

5. Push your branch.

```bash
git push origin feature/your-feature-name
```

6. Open a Pull Request.

---

## 📄 License

- Source code is licensed under the [MIT License](LICENSE).
- Project documentation is licensed under [Creative Commons Attribution 4.0 International](LICENSE-DOCUMENTATION).

---

⭐ If you find this project interesting, consider giving it a star on GitHub!

**Built with ❤️ by Ayush**