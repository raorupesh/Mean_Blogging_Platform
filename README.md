![Mean project preview](docs/branding/github-social-preview.png)

# Mean: A Medium-like Blogging Platform

A modern **blogging platform** built with **Next.js 14, Neon PostgreSQL, and Resend**, featuring **authentication, call scheduling, and a clean developer experience**.  

🚀 Designed with scalability, user experience, and clean architecture in mind — this project demonstrates full-stack engineering skills across **frontend, backend, database design, API development, and deployment**.  

---

## ✨ Features  

- 🔐 **User Authentication** – Sign up, log in, and manage profiles securely with JWT & cookies  
- 📰 **Blog Posts** – Create, read, update, and delete posts with **Markdown support**  
- 📅 **Call Scheduling** – Schedule calls with authors + get email notifications  
- 💬 **Comment System** – Add, edit, and delete comments on posts  
- 🔖 **Bookmarking** – Save and organize your favorite posts  
- 👤 **User Profiles** – Explore author details and their published content  
- 🏷️ **Tags System** – Categorize and filter posts by tags  
- 🖼️ **Image Uploads** – Upload cover images with **UploadThing**  
- 🖊️ **Rich Text Editor** – Markdown editor with live preview  
- 📲 **Responsive Design** – Mobile-first, adaptive UI with **TailwindCSS**  
- ⚡ **Real-time Feedback** – Toast notifications for actions  
- 📜 **API Documentation** – **Swagger/OpenAPI** docs available in-app  

---

## 🛠️ Tech Stack  

**Frontend:**  
- ⚛️ [Next.js 14 (App Router)](https://nextjs.org/) + React 18  
- 🎨 [TailwindCSS](https://tailwindcss.com/) with custom dark/light theme  
- 🧩 [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)  
- ✅ [React Hook Form](https://react-hook-form.com/) for form validation  

**Backend & APIs:**  
- 🛠️ Next.js API Routes & Middleware  
- 🗄️ [Drizzle ORM](https://orm.drizzle.team/) with [Neon PostgreSQL](https://neon.tech/)  
- 🔑 JWT-based auth with **HTTP-only cookies**  
- 📧 [Resend](https://resend.com/) for transactional emails  
- 📜 Swagger/OpenAPI for auto-generated API documentation  

**Other:**  
- 🖼️ [UploadThing](https://uploadthing.com/) for media storage  
- ⚡ Context API + React Hooks for state management  

---

## 🗂️ Database & Data Model  

- Relational DB: **PostgreSQL (Neon)**  
- Designed schema for **users, posts, comments, tags, bookmarks, and calls**  
- Ensures **data integrity**, **relationships**, and efficient **querying**  

---

## 🚀 Getting Started  

### ✅ Prerequisites  
- Node.js 18+  
- Neon PostgreSQL Database  
- Resend API Key  


### 🖥️ Installation

```bash
# Clone repository
git clone https://github.com/yourusername/mean-blog.git  

# Install dependencies
npm install  

# Run development server
npm run dev  
```

Now open 👉 [http://localhost:3000](http://localhost:3000)

---

Includes:

* 🔑 Authentication APIs
* 📰 Post CRUD APIs
* 💬 Comment APIs
* 📅 Call Scheduling APIs

---

## 🌍 Deployment

Easily deployable to **Vercel**:

1. Push repo to GitHub
2. Import project into Vercel
3. Configure environment variables
4. Deploy 🎉

---

## ✅ Project Requirements Covered

* 🌐 Web-based **responsive UI**
* 🔎 Query posts & users with **forms & tags**
* 📄 Entity pages (e.g., **user profiles, posts**)
* 🗄️ Uses **PostgreSQL (relational DB)**
* ✍️ Create, update, delete data (posts, comments, bookmarks)
* 🔑 User authentication & authorization
* 🔗 REST APIs with **Swagger/OpenAPI docs**

---

## 🎯 Why This Project Stands Out

This project is not just a blog clone — it showcases **real-world full-stack engineering**:

* ✅ End-to-end product mindset (frontend, backend, DB, APIs, deployment)
* ✅ Clean code with **TypeScript, React, and Next.js 14 App Router**
* ✅ Practical integrations (**Resend, UploadThing, Neon, Swagger**)
* ✅ Professional-level documentation and developer experience

💡 As a recruiter, you’ll see that I can:

* Build **scalable, user-focused applications**
* Design and optimize **relational data models**
* Deliver **secure authentication and robust APIs**
* Deploy and maintain **production-ready applications**

---

## Project guide

[Business requirements](ENGINEERING.md#business-requirements) · [Architecture](ENGINEERING.md#architecture) · [SDLC](ENGINEERING.md#software-development-lifecycle) · [Future enhancements](ENGINEERING.md#future-enhancements)

The [MIT license](LICENSE) covers original contributions by Rupeshwar Rao. Other contributors retain their rights. Third-party code, course materials, datasets, media and dependencies remain subject to their respective terms.
