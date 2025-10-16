import { connectDB } from "@/lib/mongodb";

export async function GET() {
  try {
    await connectDB();
    return new Response("✅ MongoDB connected successfully!", { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response("❌ Connection failed: " + error.message, { status: 500 });
  }
}
