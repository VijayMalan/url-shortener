import { NextResponse } from "next/server";
import client from "@/lib/mongodb";
import { nanoid } from "nanoid";

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    await client.connect();

    const db = client.db("url-shortener");
    const collection = db.collection("links");

    let shortCode = "";

    while (true) {
      shortCode = nanoid(6);

      const exists = await collection.findOne({
        short: shortCode,
      });

      if (!exists) break;
    }

    await collection.insertOne({
      original: url,
      short: shortCode,
      createdAt: new Date(),
    });

    return NextResponse.json({
      original: url,
      short: shortCode,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}