import { supabase } from "./supabaseClient";

export const LEAD_STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "scheduled", label: "Scheduled" },
  { value: "confirmed", label: "Confirmed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "completed", label: "Completed" },
  { value: "closed", label: "Closed" },
];

export const LEAD_DEPARTMENTS = [
  "Sports injury",
  "Hip",
  "Knee",
  "Shoulder",
  "Hand & Wrist",
  "Foot & Ankle",
  "Physiotherapy",
  "Rehabilitation",
];

const LEAD_COLUMNS = [
  "id",
  "name",
  "email",
  "phone",
  "department",
  "preferred_doctor_name",
  "preferred_date",
  "preferred_time_window",
  "message",
  "lead_source",
  "status",
  "staff_notes",
  "created_at",
  "updated_at",
  "deleted_at",
].join(",");

function throwOnError(error, fallback) {
  if (error) {
    throw new Error(error.message || fallback);
  }
}

export async function getAppointmentLeads({ showDeleted }) {
  const pageSize = 500;
  const leads = [];

  for (let offset = 0; ; offset += pageSize) {
    let query = supabase
      .from("appointment_leads")
      .select(LEAD_COLUMNS)
      .order("created_at", { ascending: false })
      .range(offset, offset + pageSize - 1);

    if (!showDeleted) {
      query = query.is("deleted_at", null);
    }

    const { data, error } = await query;
    throwOnError(error, "Unable to load appointment leads.");
    leads.push(...(data || []));
    if (!data || data.length < pageSize) return leads;
  }
}

export async function updateAppointmentLead(id, updates) {
  const { data, error } = await supabase
    .from("appointment_leads")
    .update(updates)
    .eq("id", id)
    .select(LEAD_COLUMNS)
    .single();

  throwOnError(error, "Unable to update appointment lead.");
  return data;
}

export async function setAppointmentLeadDeleted(id, deleted) {
  return updateAppointmentLead(id, {
    deleted_at: deleted ? new Date().toISOString() : null,
  });
}

function csvCell(value) {
  let text = String(value ?? "");

  if (/^[\t\r ]*[=+\-@]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replaceAll('"', '""')}"`;
}

export function exportAppointmentLeadsToCsv(leads) {
  const headers = [
    "Lead ID",
    "Created At",
    "Name",
    "Phone",
    "Email",
    "Department",
    "Preferred Doctor",
    "Preferred Date",
    "Preferred Time",
    "Message",
    "Lead Source",
    "Status",
    "Staff Notes",
    "Deleted At",
  ];

  const rows = leads.map((lead) => [
    lead.id,
    lead.created_at,
    lead.name,
    lead.phone,
    lead.email,
    lead.department,
    lead.preferred_doctor_name,
    lead.preferred_date,
    lead.preferred_time_window,
    lead.message,
    lead.lead_source,
    lead.status,
    lead.staff_notes,
    lead.deleted_at,
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `esmi-appointment-leads-${new Date()
    .toISOString()
    .slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
