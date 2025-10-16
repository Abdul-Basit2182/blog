import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";
import { getCurrentUser } from "@/lib/session"; // returns { id: "..." }

export default async function BlogPage({ params }) {
  await connectDB();

  const post = await Post.findById(params.id).populate("author", "_id name email");
  const currentUser = await getCurrentUser(); // { id: "..." }

  const isAuthor = currentUser && post.author && currentUser.id === post.author._id.toString();

  return (
    <div style={{
      padding: "2rem",
      maxWidth: "800px",
      margin: "3rem auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#f9f9f9",
      borderRadius: "12px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
    }}>
      <h1 style={{ marginBottom: "0.5rem", fontSize: "2.2rem", color: "#111", lineHeight: "1.2" }}>
        {post.title}
      </h1>

      <p style={{ color: "gray", marginBottom: "1.5rem", fontStyle: "italic", fontSize: "0.95rem" }}>
        by {post.author?.name || post.author?.email || "Unknown Author"}
      </p>

      <p style={{ lineHeight: "1.8", color: "#333", fontSize: "1rem", whiteSpace: "pre-line" }}>
        {post.content}
      </p>

      {isAuthor && (
        <div style={{ marginTop: "2rem" }}>
          <a 
            href={`/edit/${post._id}`}
            style={{
              display: "inline-block",
              padding: "0.6rem 1.5rem",
              backgroundColor: "#f0ad4e",
              color: "#fff",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: "500",
              marginRight: "1rem"
            }}
          >
            Edit Blog
          </a>
        </div>
      )}

      <div style={{ marginTop: "1rem" }}>
        <a 
          href="/"
          style={{
            display: "inline-block",
            padding: "0.6rem 1.5rem",
            backgroundColor: "#0070f3",
            color: "#fff",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "500"
          }}
        >
          ← Back to all blogs
        </a>
      </div>
    </div>
  );
}
