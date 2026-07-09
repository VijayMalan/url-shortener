import client from "@/lib/mongodb";
import { redirect } from "next/navigation";

export default async function RedirectPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  await client.connect();

  const db = client.db("url-shortener");
  const collection = db.collection("links");

  const link = await collection.findOne({
    short: code,
  });

  if (!link) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <h1 className="text-6xl font-bold text-black">404</h1>
        <p className="mt-4 text-xl text-gray-600">
          Short URL not found.
        </p>

        <a
          href="/"
          className="mt-6 bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800"
        >
          Go Back Home
        </a>
      </div>
    );
  }

  redirect(link.original);
}