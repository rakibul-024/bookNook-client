"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const LoginPage = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(""); // "google" | "github" | ""

  const getCallbackUrl = () => {
    const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");
    return callbackUrl?.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/";
  };

  // Email & Password Login (Better Auth)
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Enter your email and password.");
      return;
    }

    setLoading(true);
    const callbackURL = getCallbackUrl();

    try {
      const { error: authError } = await authClient.signIn.email({
        email,
        password,
        rememberMe,
        callbackURL,
      });

      if (authError) {
        toast.error(authError.message || "Invalid email or password.");
        setLoading(false);
        return;
      }

      router.replace(callbackURL);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  // Social Sign-In (Google & GitHub)
  const handleSocialSignIn = async (provider) => {
    setSocialLoading(provider);

    try {
      await authClient.signIn.social({
        provider,
        callbackURL: getCallbackUrl(),
      });
    } catch {
      toast.error(`Failed to sign in with ${provider}. Please try again.`);
      setSocialLoading("");
    }
  };

  return (
    <section className="min-h-[calc(100vh-64px)] w-full bg-[#f8f9fa] dark:bg-[#0B1412] flex items-center justify-center px-4 py-12 sm:py-16">
      <div className="w-full max-w-115 rounded-2xl bg-white dark:bg-[#13211C] border border-[#e5e9ec] dark:border-[#253831] p-7 sm:p-10 shadow-xs">
        {/* Heading & Subtitle */}
        <div className="mb-7">
          <h1 className="font-serif text-3xl sm:text-[34px] font-normal tracking-tight text-[#12261d] dark:text-[#E9F1ED] mb-2">
            Welcome back, reader.
          </h1>
          <p className="text-sm text-[#64748b] dark:text-[#A7B8B0]">
            Your next chapter is right where you left it.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} noValidate className="space-y-4">
          {/* Email Address */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs sm:text-[13px] font-semibold text-[#1e293b] dark:text-[#E9F1ED] mb-1.5"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#13211C] border border-[#dde2e7] dark:border-[#253831] text-sm text-[#12261d] dark:text-[#E9F1ED] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#067655] focus:ring-2 focus:ring-[#067655]/15 transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-xs sm:text-[13px] font-semibold text-[#1e293b] dark:text-[#E9F1ED] mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full h-11 px-3.5 rounded-lg bg-white dark:bg-[#13211C] border border-[#dde2e7] dark:border-[#253831] text-sm text-[#12261d] dark:text-[#E9F1ED] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#067655] focus:ring-2 focus:ring-[#067655]/15 transition-all"
            />
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-[#cbd5e1] dark:border-[#33463D] text-[#067655] dark:text-[#34D399] focus:ring-[#067655] cursor-pointer accent-[#067655]"
              />
              <label
                htmlFor="remember"
                className="text-xs text-[#64748b] dark:text-[#A7B8B0] cursor-pointer select-none"
              >
                Remember me
              </label>
            </div>
            <button
              type="button"
              onClick={() =>
                toast.info("Password reset is not available yet.")
              }
              className="text-xs font-medium text-[#067655] dark:text-[#34D399] hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Primary Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 mt-2 rounded-lg bg-[#067655] hover:bg-[#056045] disabled:opacity-60 text-white font-semibold text-sm transition-colors duration-200 cursor-pointer shadow-xs"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6 flex items-center justify-center">
          <div className="w-full border-t border-[#e2e8f0] dark:border-[#253831]" />
          <span className="bg-white dark:bg-[#13211C] px-3 text-xs text-[#64748b] dark:text-[#A7B8B0] shrink-0">
            or continue with
          </span>
        </div>

        {/* Social Auth Buttons (Google & GitHub) */}
        <div className="space-y-3">
          {/* Google Button */}
          <button
            type="button"
            onClick={() => handleSocialSignIn("google")}
            disabled={!!socialLoading}
            className="w-full h-11 rounded-lg bg-white dark:bg-[#13211C] hover:bg-[#f8fafc] dark:hover:bg-[#17261F] disabled:opacity-60 border border-[#dde2e7] dark:border-[#253831] text-sm font-semibold text-[#1e293b] dark:text-[#E9F1ED] flex items-center justify-center gap-2.5 transition-colors duration-200 cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            {socialLoading === "google"
              ? "Connecting to Google..."
              : "Continue with Google"}
          </button>

          {/* GitHub Button */}
          <button
            type="button"
            onClick={() => handleSocialSignIn("github")}
            disabled={!!socialLoading}
            className="w-full h-11 rounded-lg bg-white dark:bg-[#13211C] hover:bg-[#f8fafc] dark:hover:bg-[#17261F] disabled:opacity-60 border border-[#dde2e7] dark:border-[#253831] text-sm font-semibold text-[#1e293b] dark:text-[#E9F1ED] flex items-center justify-center gap-2.5 transition-colors duration-200 cursor-pointer"
          >
            <svg className="w-4 h-4 fill-[#1e293b]" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            {socialLoading === "github"
              ? "Connecting to GitHub..."
              : "Continue with GitHub"}
          </button>
        </div>

        {/* Footer Register Link */}
        <p className="text-center text-xs sm:text-[13px] text-[#64748b] dark:text-[#A7B8B0] mt-6">
          New to BookNook?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#067655] dark:text-[#34D399] hover:underline ml-1"
          >
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
};

export default LoginPage;