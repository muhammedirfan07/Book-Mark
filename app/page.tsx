"use client";
import { useState } from "react";
import { supabase } from "@/utils/supabase/client";

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);

  const loginWithGoogle = async () => {
    setIsLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });
  };
 const getUser = async () => {
  let user = await supabase.auth.getUser();
  console.log('User:', user);
 }
 
  return (
    <>
      <div
        className="min-h-screen flex"
        style={{ fontFamily: "'DM Sans', sans-serif", background: "#fafaf8" }}
      >
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-sm">
            <div className="mb-10 fade-up fade-up-1">
              <h2
                className="text-3xl font-bold mb-2" 
              >
                Sign in
              </h2>
              <p style={{ color: "#888", fontSize: "15px" }}>
                Use your Google account to continue
              </p>
            </div>
            <div className="fade-up fade-up-2">
              <button
                onClick={loginWithGoogle}
                disabled={isLoading}
                className={`google-btn w-full flex items-center justify-center gap-3 rounded-2xl py-4 px-6 text-sm font-medium transition-all ${
                  isLoading ? "loading-btn" : ""
                }`}
                style={{
                  background: "#fff",
                  color: "#111",
                  border: "1.5px solid #e5e5e5",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  cursor: isLoading ? "wait" : "pointer",
                  fontSize: "15px",
                }}
              >
                {isLoading ? (
                  <>
                    <div
                      className="w-5 h-5 rounded-full border-2 border-gray-300"
                      style={{
                        borderTopColor: "#1a1a2e",
                        animation: "spin 0.8s linear infinite",
                      }}
                    />
                    <span style={{ color: "#666" }}>Signing in...</span>
                  </>
                ) : (
                  <>
                    <GoogleIcon />
                    <span>Continue with Google</span>
                  </>
                )}
              </button>
            </div>

            <div
              className="flex items-center gap-4 my-8 fade-up fade-up-3"
              style={{ opacity: 0.4 }}
            >
              <div className="flex-1 h-px" style={{ background: "#ddd" }} />
              <span className="text-xs tracking-wider uppercase text-gray-400">
                or
              </span>
              <div className="flex-1 h-px" style={{ background: "#ddd" }} />
            </div>
            <div className="fade-up fade-up-3">
              <button
                className="w-full py-4 px-6 rounded-2xl text-sm font-medium transition-all"
                style={{
                  background: "transparent",
                  color: "#555",
                  border: "1.5px solid #e5e5e5",
                  fontSize: "15px",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.borderColor = "#1a1a2e";
                  (e.target as HTMLElement).style.color = "#1a1a2e";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.borderColor = "#e5e5e5";
                  (e.target as HTMLElement).style.color = "#555";
                }}
              >
                Continue with SSO
              </button>
            </div>
            <p
              className="text-center mt-10 fade-up fade-up-4"
              style={{ fontSize: "13px", color: "#aaa", lineHeight: "1.6" }}
            >
              By continuing, you agree to our{" "}
              <a
                href="#"
                style={{
                  color: "#555",
                  textDecoration: "underline",
                  textUnderlineOffset: "2px",
                }}
              >
                Terms
              </a>{" "}
              &{" "}
              <a
                href="#"
                style={{
                  color: "#555",
                  textDecoration: "underline",
                  textUnderlineOffset: "2px",
                }}
              >
                Privacy Policy
              </a>
            </p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        </div>
      </div>
    </>
  );
}