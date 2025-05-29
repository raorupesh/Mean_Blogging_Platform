# Mean – Medium-like Blogging Platform

**Version:** 0.1.0  
**Status:** Development  
**Authors:** Rupeshwar Rao, Karthikeya Panangipalli, Meher Sukthi Buruguru, Nandan Varma Pericharla, Vamshi Toramamidi
**Course Title**: CPSC 5200-01 Software Architecture and Design 25WQ 

---

## 🚀 Overview

Mean is a full-featured, web-based blogging platform inspired by Medium. It empowers content creators to write rich-markdown articles, engage with readers through comments and bookmarks, and schedule one-on-one calls with their audience.

---

## ✨ Features

- **User Management**: Register, login, manage profile, and set call availability.
- **Content Management**: Create, edit, publish posts with markdown editor, tags, and cover images.
- **Social Interaction**: Comment on posts (threaded), bookmark favorites.
- **Call Scheduling**: Readers can request 15/30-minute calls with authors; authors can confirm/decline.
- **Administration**: Flag content, moderate users, basic analytics.

---

## 🛠️ Tech Stack

| Layer               | Technology                        |
| ------------------- | --------------------------------- |
| Frontend            | Next.js 14 (App Router), React    |
| Backend             | Next.js API Routes, TypeScript    |
| Database            | Neon PostgreSQL (Serverless)      |
| ORM                 | Drizzle ORM                       |
| Styling             | Tailwind CSS, Shadcn/UI, Radix UI |
| File Uploads        | UploadThing API                   |
| Emails              | Resend API                        |
| Hosting             | Vercel (CDN, Edge Functions)      |

---

## 🏗️ Architecture Highlights

- **Monolithic Next.js codebase** (SSR + API Routes)
- **API-First Design**: Scalable REST API for web + future mobile clients
- **Layered Architecture**: UI → Application Logic → API Layer → Data Access
- **Security**: JWT Auth (cookies), CSRF protection, Helmet, CSP headers
- **Accessibility**: WCAG 2.1 AA compliance, keyboard navigation, aria-labels
- **Scalability**: Horizontal auto-scaling, stateless functions, edge CDN

---

## 🗄️ Database Schema (Neon PostgreSQL)

| Table         | Fields                                                  |
| ------------- | ------------------------------------------------------- |
| `users`       | id, name, email, password, bio, timestamps              |
| `posts`       | id, title, content, userId, tags, imageUrl, timestamps |
| `comments`    | id, postId, userId, content, timestamps                 |
| `bookmarks`   | userId, postId, createdAt                               |
| `callRequests`| id, authorId, requesterId, email, date, time, status    |

---

## 📦 Deployment

- Hosted on Vercel (CDN + Edge)
- Serverless architecture for API + database
- One-click preview deployments per pull request

---