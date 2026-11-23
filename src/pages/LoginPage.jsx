import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { getErrorMessage } from "../authErrors.js";

function LoginPage() {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const goTo = location.state?.from?.pathname || "/"; // where the guest was going

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy ] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate(goTo, { replace: true });
    } catch (error) {
      setError(authErrorMessages.getErrorMessage(error.code));
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    setError("");
    try {
      await loginWithGoogle();
    } catch (error) {
      setError(authErrorMessages.getErrorMessage(error.code));
    }
  }
  return (
    <section className="login-page">
      <form className="card form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn" disabled={busy}>
          {busy ? "Logging in..." : "Login"}
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={handleGoogle}
        >
          Continue with Google
        </button>
        <p className="muted">
          No account? <Link to="/register">Register here</Link>
        </p>
      </form>
    </section>
  );
}

export default LoginPage;
