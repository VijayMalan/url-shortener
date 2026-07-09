"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const [links, setLinks] = useState<
    { original: string; short: string }[]
  >([]);

  async function handleShorten() {
    if (!url.trim()) {
      alert("Please enter a URL");
      return;
    }

    try {
      new URL(url);
    } catch {
      alert("Please enter a valid URL");
      return;
    }

    setLoading(true);

    const response = await fetch("/api/shorten", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
    });

    const data = await response.json();

    const fullShortUrl = `${window.location.origin}/${data.short}`;

    setShortUrl(fullShortUrl);

    setLinks([
      ...links,
      {
        original: data.original,
        short: fullShortUrl,
      },
    ]);

    setUrl("");
    setLoading(false);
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
            disabled={loading}
            className="w-full bg-black text-white p-3 rounded-lg disabled:bg-gray-500"
          >
            {loading ? "Shortening..." : "Shorten URL"}
          </button>

          {shortUrl && (
            <div className="mt-4 p-3 bg-gray-100 rounded-lg">
              <p className="text-black">Your Short URL:</p>

              <a
                href={shortUrl}
                target="_blank"
                className="font-bold text-blue-600 underline break-all"
              >
                {shortUrl}
              </a>
            </div>
          )}

          {links.length > 0 && (
            <div className="mt-6">
              <h3 className="font-bold mb-2 text-black">
                Previous Links
              </h3>

              {links.map((link, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-3 mb-2"
                >
                  <p className="text-sm text-gray-600 break-all">
                    {link.original}
                  </p>

                  <div className="flex justify-between items-center mt-2 gap-2">
                    <a
                      href={link.short}
                      target="_blank"
                      className="font-bold text-blue-600 underline break-all"
                    >
                      {link.short}
                    </a>

                    <button
                      onClick={() =>
                        navigator.clipboard.writeText(link.short)
                      }
                      className="bg-black text-white px-3 py-1 rounded"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}