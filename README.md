# URL Shortener

A full-stack URL Shortener web application built using **Next.js**, **React**, **TypeScript**, **MongoDB Atlas**, and **Tailwind CSS**. Users can convert long URLs into unique, shorter links and use them to redirect to the original website.

## Live Demo

🌐 https://vshortly.vercel.app

---

## Features

- Convert long URLs into short, unique links
- Automatic redirection to the original URL
- Stores URLs in MongoDB Atlas
- Responsive and clean UI
- Unique short code generation
- Fast API-based architecture
- Deployed on Vercel

---

## Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Next.js API Routes

### Database
- MongoDB Atlas
- MongoDB Node.js Driver

### Deployment
- Vercel

---

## Project Structure

```
url-shortener/
│
├── app/
│   ├── api/
│   │   └── shorten/
│   │       └── route.ts
│   ├── [shortCode]/
│   │   └── page.tsx
│   ├── page.tsx
│   └── layout.tsx
│
├── lib/
│   └── mongodb.ts
│
├── public/
│
├── package.json
│
└── README.md
```

---

## How It Works

1. User enters a long URL.
2. Frontend sends a POST request to the API.
3. Backend generates a unique short code.
4. Original URL and short code are stored in MongoDB.
5. A shortened URL is returned to the user.
6. Visiting the shortened URL redirects the user to the original website.

---

## API Endpoints

### Create Short URL

```
POST /api/shorten
```

Request

```json
{
  "url": "https://example.com"
}
```

Response

```json
{
  "shortUrl": "https://vshortly.vercel.app/Ab12Cd"
}
```

---

### Redirect

```
GET /:shortCode
```

Example

```
https://vshortly.vercel.app/Ab12Cd
```

Redirects to

```
https://example.com
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/VijayMalan/url-shortener.git
```

Move into the project

```bash
cd url-shortener
```

Install dependencies

```bash
npm install
```

Create a `.env.local` file

```env
MONGODB_URI=your_mongodb_connection_string
```

Run the development server

```bash
npm run dev
```

Visit

```
http://localhost:3000
```

---

## Future Improvements

- User authentication
- Custom short URLs
- QR code generation
- Link expiration
- Click analytics
- Dashboard for managing links
- Rate limiting
- URL validation

---

## Skills Demonstrated

- Full-Stack Web Development
- REST API Development
- React & Next.js
- TypeScript
- MongoDB Integration
- Database Design
- API Routing
- Responsive UI Design
- Vercel Deployment

---

## Author

**Vijay Malan**

GitHub: https://github.com/VijayMalan
