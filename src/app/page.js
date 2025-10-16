import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";
import User from "@/models/User";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  await connectDB();
  const posts = await Post.find().populate("author", "name email").sort({ createdAt: -1 });

  return (
    <div style={{
      padding: "2rem",
      maxWidth: "900px",
      margin: "auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f5f5f5",
      minHeight: "100vh"
    }}>
      <h1 style={{
        textAlign: "center",
        marginBottom: "3rem",
        fontSize: "2.5rem",
        color: "#333"
      }}>All Blogs</h1>

      {posts.length === 0 ? (
        <p style={{
          textAlign: "center",
          color: "gray",
          fontSize: "1.2rem"
        }}>No blogs yet. Create one!</p>
      ) : (
        posts.map((post) => (
          <div
            key={post._id}
            style={{
              border: "1px solid #eee",
              borderRadius: "12px",
              padding: "1.5rem",
              marginBottom: "2rem",
              background: "#fff",
              boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
              transition: "all 0.2s",
            }}
          >
            <h3 style={{
              marginBottom: "0.5rem",
              color: "#111",
              fontSize: "1.6rem"
            }}>{post.title}</h3>

            <p style={{
              color: "gray",
              marginBottom: "1rem",
              fontStyle: "italic"
            }}>
              by {post.author?.name || post.author?.email || "Unknown Author"}
            </p>

            <Link
              href={`/blog/${post._id}`}
              style={{
                display: "inline-block",
                padding: "0.5rem 1.2rem",
                backgroundColor: "#0070f3",
                color: "#fff",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: "500",
                transition: "all 0.2s",
              }}
            >
              Read more →
            </Link>
          </div>
        ))
      )}
    </div>
  );
}
