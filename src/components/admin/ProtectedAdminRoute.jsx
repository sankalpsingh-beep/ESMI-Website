import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";

function ProtectedAdminRoute({ children }) {
  const [access, setAccess] = useState("checking");

  useEffect(() => {
    let active = true;

    async function verifyAccess() {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (!active) return;

        if (error) {
          setAccess("error");
          return;
        }

        if (!data.session) {
          setAccess("signed-out");
          return;
        }

        const { data: isAdmin, error: authorizationError } =
          await supabase.rpc("is_esmi_admin");
        if (!active) return;

        if (authorizationError) {
          setAccess("error");
          return;
        }

        if (!isAdmin) {
          await supabase.auth.signOut();
          if (active) setAccess("denied");
          return;
        }

        setAccess("authorized");
      } catch {
        if (active) setAccess("error");
      }
    }

    verifyAccess();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && active) setAccess("signed-out");
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (access === "signed-out" || access === "denied") {
    return <Navigate to="/admin/login" replace />;
  }

  if (access === "error") {
    return (
      <main className="esmi-admin-gate">
        <div>
          <h1>Unable to verify admin access</h1>
          <p>Check the Supabase connection and admin provisioning, then retry.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (access !== "authorized") {
    return (
      <main className="esmi-admin-gate" role="status">
        Checking administrator access…
      </main>
    );
  }

  return children;
}

export default ProtectedAdminRoute;
