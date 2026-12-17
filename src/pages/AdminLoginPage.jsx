import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import "../styles/admin-dashboard.css";

const ADMIN_EMAIL = "esmi.excelcare@gmail.com";

function AdminLoginPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage("");

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: ADMIN_EMAIL,
        password,
      });

      if (signInError) {
        setErrorMessage("Sign-in failed. Check the password and try again.");
        return;
      }

      const { data: isAdmin, error: accessError } =
        await supabase.rpc("is_esmi_admin");
      if (accessError || !isAdmin) {
        const { error: signOutError } = await supabase.auth.signOut();
        if (signOutError) {
          setErrorMessage(
            "Unable to verify administrator access or end this session. Please reload and try again."
          );
          return;
        }

        setErrorMessage(
          accessError
            ? "Unable to verify administrator access. Check the Supabase setup and try again."
            : "This account is not provisioned as the ESMI administrator."
        );
        return;
      }

      navigate("/admin/leads", { replace: true });
    } catch {
      setErrorMessage("Unable to complete sign-in. Check the account setup and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="esmi-admin-login-page">
      <section className="esmi-admin-login-card">
        <span className="esmi-admin-eyebrow">ESMI administration</span>
        <h1>Secure sign in</h1>
        <p>Sign in to manage appointment enquiries.</p>

        <form className="esmi-admin-login-form" onSubmit={handleSubmit}>
          <label>
            Administrator email
            <input type="email" value={ADMIN_EMAIL} readOnly />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          {errorMessage && (
            <p className="esmi-admin-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button type="submit" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <a className="esmi-admin-back-link" href="/">
          Return to ESMI website
        </a>
      </section>
    </main>
  );
}

export default AdminLoginPage;
