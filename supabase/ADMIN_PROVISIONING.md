# ESMI admin and Supabase setup

The ESMI database is separate from Excelcare's project. The browser uses only
`VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Never add a
service-role key to a `VITE_` variable, source file, or browser environment.

## 1. Apply the migration

Install the Supabase CLI and obtain the ESMI project's reference from
**Project Settings → General**. From the repository root:

```powershell
supabase login
supabase link --project-ref <ESMI_PROJECT_REF>
supabase db push
```

Review the linked project name before confirming `db push`. It applies the
tracked migration and is not interchangeable with Excelcare's project.

## 2. Provision the one administrator

In the ESMI Supabase Dashboard:

1. Open **Authentication → Users** and invite or create
   `esmi.excelcare@gmail.com`.
2. Set a strong, unique password through the trusted Auth flow; do not share
   credentials in chat or source control. Confirm the account.
3. Keep public sign-up disabled. The dashboard has no user-registration route.
4. Copy the user's Auth UUID from the Users list.
5. In **SQL Editor**, run the following after replacing `<AUTH_USER_UUID>` with
   that UUID:

```sql
insert into public.esmi_admins
  (singleton, user_id, email, display_name, active)
values
  (true, '<AUTH_USER_UUID>', 'esmi.excelcare@gmail.com', 'ESMI Administrator', true);
```

The migration restricts this table to one row and validates the Auth user's
email. Do not invent or reuse an Excelcare Auth UUID.

## 3. Deploy public appointment submission

The browser invokes `submit-appointment`; the function validates the form and
performs the insert with the server-side Supabase service-role credential.
That credential is never included in the website bundle. The table grants no
public insert access.

Set `ESMI_ALLOWED_ORIGINS` as a Supabase Edge Function secret to a comma-separated
list of exact origins, for example the production ESMI origin and
`http://localhost:5173`. Then deploy:

```powershell
supabase secrets set ESMI_ALLOWED_ORIGINS="https://<ESMI_SITE_ORIGIN>,http://localhost:5173"
supabase functions deploy submit-appointment
```

Supabase supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge
Functions. If the project does not provide the service-role variable by
default, configure it only in the Edge Function secrets. Never put it in
`.env.local`, Vercel frontend variables, or any `VITE_` variable.

The public function is configured with JWT verification disabled because
visitors submit without signing in. It validates the request, checks the
configured origin and includes a honeypot, but origin checks are not a complete
spam defense. Add persistent rate limiting and a CAPTCHA/Turnstile verification
before relying on it for high-volume production traffic.

## 4. Configure Auth and website hosting

- In **Authentication → URL Configuration**, set the ESMI site URL and allowed
  redirect URLs for the deployed site and local development.
- Keep email/password sign-in enabled for the provisioned admin, public sign-up
  disabled. Do not require MFA/AAL2 for this password-only admin flow. Existing
  authenticator factors are not removed by the application or migration.
- The password-only login still calls `is_esmi_admin()`. The follow-up migration
  removes the `aal2` check while retaining the active-admin, exact-email, and
  authenticated-user checks used by the lead and audit RLS policies.
- Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in the
  frontend build environment for local development and the hosting provider.
- Do not configure Realtime for this dashboard; it loads and refreshes leads
  through the protected table API.

## 5. Verify access before launch

1. Sign in at `/admin/login` as the provisioned address and confirm `/admin/leads`
   loads.
2. Confirm an unprovisioned authenticated account cannot read or update leads.
3. Confirm an anonymous client cannot select, insert, update, or delete table
   rows directly.
4. Submit a test enquiry and verify its form values, status, consent timestamp,
   audit event, and Web3Forms notification.
5. Confirm status changes, notes, soft-delete/restore, filters, and CSV export.

This repository does not apply the migration, create the Auth user, deploy the
function, or access the Supabase project.
