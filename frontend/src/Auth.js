import { useState } from "react";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

function Auth({ onAuthSuccess, initialMessage = "" }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(initialMessage);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    if (!isLogin && password !== confirmPassword) {
      setMessage("Passwords do not match.");
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch(
        `${API_BASE_URL}${isLogin ? "/auth/login" : "/auth/register"}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(
            isLogin ? { email, password } : { name, email, password }
          )
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Authentication failed");
      }

      onAuthSuccess({
        token: data.token,
        user: data.user
      });
    } catch (error) {
      setMessage(error.message || "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-layout">
      <section className="auth-copy">
        <p className="eyebrow">Code Reviewer</p>
        <h1>Ship cleaner code with fast AI reviews and saved history.</h1>
        <p className="auth-description">
          Sign in to review snippets, keep your feedback history, manage your profile, and
          iterate in one place.
        </p>
        <div className="feature-list">
          <div className="feature-card">
            <strong>Focused feedback</strong>
            <span>Spot bugs, edge cases, and cleanup opportunities faster.</span>
          </div>
          <div className="feature-card">
            <strong>Complexity analysis</strong>
            <span>Get time and space complexity notes alongside better code suggestions.</span>
          </div>
          <div className="feature-card">
            <strong>Searchable history</strong>
            <span>Filter previous reviews by language, date order, and content.</span>
          </div>
        </div>
      </section>

      <section className="auth-card">
        <p className="panel-kicker">{isLogin ? "Welcome back" : "Create account"}</p>
        <h2>{isLogin ? "Sign in to continue" : "Start your workspace"}</h2>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin ? (
            <label>
              <span>Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                minLength={2}
              />
            </label>
          ) : null}

          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
              minLength={6}
            />
          </label>

          {!isLogin ? (
            <label>
              <span>Confirm Password</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                required
                minLength={6}
              />
            </label>
          ) : null}

          {message ? <div className="banner banner-error">{message}</div> : null}

          <button className="primary-button full-width" type="submit" disabled={submitting}>
            {submitting ? "Please wait..." : isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <button
          className="link-button"
          type="button"
          onClick={() => {
            setIsLogin(!isLogin);
            setMessage("");
          }}
        >
          {isLogin ? "Need an account? Register" : "Already have an account? Login"}
        </button>
      </section>
    </div>
  );
}

export default Auth;
