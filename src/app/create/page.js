"use client";

import { useState } from "react";

export default function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/create-post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    setLoading(false);

    if (res.ok) {
      alert("✅ Blog created successfully!");
      setTitle("");
      setContent("");
    } else {
      const msg = await res.text();
      alert("❌ Error creating blog: " + msg);
    }
  };

  return (
    <div style={{
  padding: "2rem",
  maxWidth: "600px",
  margin: "3rem auto",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  backgroundColor: "#f9f9f9",
  borderRadius: "12px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
}}>
  <h2 style={{
    textAlign: "center",
    marginBottom: "1.5rem",
    fontSize: "1.8rem",
    color: "#111"
  }}>Create Blog</h2>

  <form onSubmit={handleSubmit}>
    <input
      type="text"
      placeholder="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
      style={{
        width: "100%",
        padding: "0.8rem 1rem",
        marginBottom: "1rem",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "1rem",
        outline: "none",
        boxSizing: "border-box",
        color: "#000"
      }}
    />

    <textarea
      placeholder="Content"
      rows={6}
      value={content}
      onChange={(e) => setContent(e.target.value)}
      required
      style={{
        width: "100%",
        padding: "0.8rem 1rem",
        marginBottom: "1.5rem",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "1rem",
        outline: "none",
        resize: "vertical",
        boxSizing: "border-box",
        color: "#000"
      }}
    />

    <button
      type="submit"
      disabled={loading}
      style={{
        width: "100%",
        padding: "0.8rem 0",
        backgroundColor: "#0070f3",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        fontSize: "1rem",
        fontWeight: "500",
        cursor: loading ? "not-allowed" : "pointer",
        opacity: loading ? 0.7 : 1
      }}
    >
      {loading ? "Creating..." : "Create Blog"}
    </button>
  </form>
</div>

  );
}
