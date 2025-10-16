import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return new Response(JSON.stringify({ error: "Unauthorized. Please log in first." }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { title, content } = await req.json();

    if (!title?.trim() || !content?.trim()) {
      return new Response(JSON.stringify({ error: "Missing title or content" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    await connectDB();

    // ✅ Find the user by email to get ObjectId
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });
    }

    // ✅ Create new post linked to the user's ObjectId
    const newPost = await Post.create({
      title,
      content,
      author: user._id,
    });

    return new Response(JSON.stringify(newPost), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("❌ Error creating blog:", error);
    return new Response(
      JSON.stringify({ error: "Error creating blog: " + error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
