"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#111",
        color: "#fff",
      }}
    >
      {/* Left side */}
      <div>
        <Link href="/" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold" }}>
          MyBlog
        </Link>
      </div>

      {/* Right side */}
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Link href="/" style={{ color: "#fff" }}>Home</Link>
        <Link href="/create" style={{ color: "#fff" }}>Create Blog</Link>

        {session ? (
          <>
            <span style={{ fontSize: "0.9rem", opacity: 0.8 }}>
              {session.user?.name || session.user?.email}
            </span>
            <button
              onClick={() => signOut()}
              style={{
                background: "crimson",
                color: "white",
                border: "none",
                padding: "0.4rem 0.8rem",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => signIn()}
            style={{
              background: "green",
              color: "white",
              border: "none",
              padding: "0.4rem 0.8rem",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
