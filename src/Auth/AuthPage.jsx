import { useState } from "react";
import { supabase } from "../services/supabase";

function AuthPage({ mode, onModeChange, onBack, onAuthSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const isSignUp = mode === "signup";
  const isReset = mode === "reset";

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (isReset) {
        const { error } = await supabase.auth.updateUser({
          password,
        });

        if (error) throw error;

        setMessage("Your password has been updated successfully!");
        onAuthSuccess();
      } else if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: name,
            },
          },
        });

        if (error) throw error;

        if (data.session) {
          onAuthSuccess();
        } else {
          setMessage(
            "Account created! Check your email for a confirmation link before signing in."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        onAuthSuccess();
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError("Please enter your email address first.");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin,
      });

      if (error) throw error;

      setMessage("Password reset link sent! Check your email.");
    } catch (err) {
      setError(err.message || "Could not send password reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md">

        <button
          onClick={onBack}
          className="text-neutral-400 hover:text-white mb-8"
        >
          ← Back to VITE
        </button>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-wider">
            VITE<span className="text-violet-500">.</span>
          </h1>

          <h2 className="text-2xl font-bold mt-6">
            {isReset
              ? "Create a new password"
              : isSignUp
                ? "Create your account"
                : "Welcome back"}
          </h2>

          <p className="text-neutral-400 mt-2">
            {isReset
              ? "Choose a new password for your VITE account."
              : isSignUp
                ? "Join VITE and discover your next favourite song."
                : "Sign in to continue listening."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {isSignUp && (
            <div>
              <label className="block text-sm mb-2">Full name</label>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
                placeholder="Your name"
              />
            </div>
          )}

          {!isReset && (
            <div>
              <label className="block text-sm mb-2">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
                placeholder="you@example.com"
              />
            </div>
          )}

          <div>
            <label className="block text-sm mb-2">
              {isReset ? "New password" : "Password"}
            </label>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
              className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
              placeholder={
                isReset ? "Enter your new password" : "Enter your password"
              }
            />
          </div>

          {!isSignUp && !isReset && (
            <div className="text-right">
              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={loading}
                className="text-sm text-violet-400 hover:text-violet-300"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          {message && (
            <p className="text-green-400 text-sm">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-50 rounded-xl py-3 font-semibold"
          >
            {loading
              ? "Please wait..."
              : isReset
                ? "Update Password"
                : isSignUp
                  ? "Create Account"
                  : "Sign In"}
          </button>

        </form>

        {!isReset && (
          <p className="text-center text-neutral-400 mt-6 text-sm">
            {isSignUp
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              onClick={() => onModeChange(isSignUp ? "signin" : "signup")}
              className="text-violet-400 hover:text-violet-300 ml-2"
            >
              {isSignUp ? "Sign In" : "Create Account"}
            </button>
          </p>
        )}

      </div>
    </div>
  );
}

export default AuthPage;