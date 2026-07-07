import { NextResponse } from "next/server";
import client from "@/lib/mongodb";

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    const randomCode = Math.random()
      .toString(36)
      .substring(2, 8);

    await client.connect();

    const database = client.db("url-shortener");

    const collection = database.collection("links");

    await collection.insertOne({
      original: url,
      short: randomCode,
    });
    console.log("Saved successfully to MongoDB");

    return NextResponse.json({
      original: url,
      short: `short.ly/${randomCode}`,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}