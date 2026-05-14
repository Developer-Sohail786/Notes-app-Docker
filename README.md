# Notes App 🚀

A full-stack Notes Application built with **Next.js**, **MongoDB**, and **NextAuth**, fully containerized using **Docker** and **Docker Compose**.

This project helped me understand real-world containerization, Docker networking, environment management, and multi-service application setup.

---

# ✨ Features

- User Authentication (NextAuth)
- Login & Registration
- Notes CRUD API
- MongoDB Database
- Dockerized Next.js App
- Docker Compose Setup
- Persistent MongoDB Volume
- Environment Variable Support

---

# 🛠️ Tech Stack

## Frontend & Backend
- Next.js
- TypeScript
- React Hook Form
- NextAuth

## Database
- MongoDB
- Mongoose

## DevOps
- Docker
- Docker Compose

---

# 📦 Docker Architecture

```text
Browser
   ↓
Next.js App (3000)
   ↓
MongoDB Container (27017)
   ↓
Docker Volume (persistent storage)
```

---

# 📁 Project Structure

```text
project/
│
├── app/
├── lib/
├── public/
├── Dockerfile
├── docker-compose.yml
├── .env.local
├── package.json
└── README.md
```

---

# ⚙️ Environment Variables

Create a `.env.local` file:

```env
MONGODB_URI=mongodb://mongodb:27017/notes
NEXTAUTH_SECRET=your_secret
NEXTAUTH_URL=http://localhost:3000
```

---

# 🐳 Running with Docker

## Build & Start Containers

```bash
docker compose up --build
```

---

# 🌐 Application URLs

## Next.js App
```text
http://localhost:3000
```

## MongoDB
```text
mongodb://localhost:27017
```

---

# 📚 What I Learned

- Writing Dockerfiles
- Managing multiple services with Docker Compose
- Docker networking
- Containerized database setup
- Environment variable handling
- Debugging production builds
- Next.js production deployment concepts

---

# 🚀 Future Improvements

- Google OAuth
- Better UI/UX
- Markdown Notes
- Rich Text Editor
- Image Uploads
- Deployment to VPS/Cloud

---

# 📌 Author

Built and containerized by Sohail.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
