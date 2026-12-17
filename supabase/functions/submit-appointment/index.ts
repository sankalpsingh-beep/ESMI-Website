import { createClient } from "npm:@supabase/supabase-js@2";

const departments = new Set([
  "Sports injury",
  "Hip",
  "Knee",
  "Shoulder",
  "Hand & Wrist",
  "Foot & Ankle",
  "Physiotherapy",
  "Rehabilitation",
]);

const doctors = new Set([
  "Dr. Barath Suresh",
  "Dr. Akshay Dhanda",
  "Dr. Shekar Mudramaiah",
  "Prajna Poonacha",
  "Dr. Sathya Vamsi Krishna",
  "Kavana Acharya",
  "Gopakumar",
]);

const timeWindows = new Set([
  "09:00 AM - 11:00 AM",
  "11:00 AM - 01:00 PM",
  "01:00 PM - 03:00 PM",
  "03:00 PM - 05:00 PM",
  "Earliest available",
]);

const leadSources = new Set([
  "Referral",
  "Instagram",
  "Facebook",
  "YouTube",
  "LinkedIn",
  "Google Search",
  "Website Direct",
  "Walk-in",
  "Other",
]);

const consentText =
  "I agree to be contacted by ESMI and to the Privacy Policy.";

function getAllowedOrigins() {
  return (Deno.env.get("ESMI_ALLOWED_ORIGINS") || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function jsonResponse(status: number, body: Record<string, unknown>, origin: string) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Content-Type": "application/json",
      Vary: "Origin",
    },
  });
}

function optionalText(value: unknown, field: string, maximumLength: number) {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "string") throw new Error(`Invalid ${field}`);

  const text = value.trim();
  if (text.length > maximumLength) throw new Error(`Invalid ${field}`);
  return text || null;
}

function requiredText(value: unknown, field: string, maximumLength: number) {
  const text = optionalText(value, field, maximumLength);
  if (!text) throw new Error(`Missing ${field}`);
  return text;
}

function validateDate(value: string | null) {
  if (value === null) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("Invalid preferred date");

  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error("Invalid preferred date");
  }

  return value;
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin") || "";
  const allowedOrigins = getAllowedOrigins();

  if (!allowedOrigins.length || !allowedOrigins.includes(origin)) {
    return new Response("Origin is not allowed", { status: 403 });
  }

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        Vary: "Origin",
      },
    });
  }

  if (request.method !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" }, origin);
  }

  const requestText = await request.text();
  if (requestText.length > 16_384) {
    return jsonResponse(413, { error: "Request is too large" }, origin);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(requestText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonResponse(400, { error: "Invalid request" }, origin);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse(400, { error: "Invalid request" }, origin);
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return jsonResponse(200, { success: true, ignored: true }, origin);
  }

  let lead: Record<string, unknown>;
  try {
    const name = requiredText(body.name, "name", 160);
    const phone = requiredText(body.phone, "phone", 64);
    const email = optionalText(body.email, "email", 254);
    const department = optionalText(body.department, "department", 80);
    const doctor = optionalText(body.doctor, "doctor", 160);
    const preferredDate = validateDate(
      optionalText(body.preferredDate, "preferred date", 10),
    );
    const preferredTime = optionalText(body.preferredTime, "preferred time", 40);
    const source = optionalText(body.source, "source", 80);
    const message = optionalText(body.message, "message", 4000);

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Invalid email");
    }
    if (department && !departments.has(department)) throw new Error("Invalid department");
    if (doctor && !doctors.has(doctor)) throw new Error("Invalid doctor");
    if (preferredTime && !timeWindows.has(preferredTime)) {
      throw new Error("Invalid preferred time");
    }
    if (source && !leadSources.has(source)) throw new Error("Invalid lead source");
    if (body.consent !== true) throw new Error("Consent is required");

    lead = {
      name,
      email,
      phone,
      department,
      preferred_doctor_name: doctor,
      preferred_date: preferredDate,
      preferred_time_window: preferredTime,
      message,
      lead_source: source,
      consent_to_contact: true,
      consent_text: consentText,
    };
  } catch {
    return jsonResponse(400, { error: "Please check the form details and try again." }, origin);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(500, { error: "Appointment submission is unavailable." }, origin);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { error } = await supabase.from("appointment_leads").insert(lead);

  if (error) {
    console.error("Appointment lead insert failed", { code: error.code });
    return jsonResponse(500, { error: "We couldn't save your request. Please try again." }, origin);
  }

  return jsonResponse(200, { success: true }, origin);
});
