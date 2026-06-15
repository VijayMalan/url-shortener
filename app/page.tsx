"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  function handleShorten() {
  const randomCode = Math.random()
    .toString(36)
    .substring(2, 8);

  setShortUrl(`short.ly/${randomCode}`);
}

  return (
    <>
      <header className="bg-black text-white p-4">
        <h1 className="text-2xl font-bold">Shortly</h1>
      </header>

      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-black text-center">
            URL Shortener
          </h2>

          <input
          type="text"
          placeholder="Enter your long URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4 text-black"
        />

          <button
           onClick={handleShorten}
           className="w-full bg-black text-white p-3 rounded-lg"
           >
             Shorten URL
          </button>

          {shortUrl && (
            <div className="mt-4 p-3 bg-gray-100 text-black rounded-lg">
              <p>Your Short URL:</p>
              <p className="font-bold text-black">{shortUrl}</p>
            </div>
          )}

          <p className="mt-4 text-sm text-gray-600">
            Current URL: {url}
          </p>
        </div>
      </main>
    </>
  );
}