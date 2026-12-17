import { useEffect, useMemo, useState } from "react";
import {
  Archive,
  Download,
  LogOut,
  RefreshCw,
  RotateCcw,
  Search,
} from "lucide-react";
import {
  exportAppointmentLeadsToCsv,
  getAppointmentLeads,
  LEAD_DEPARTMENTS,
  LEAD_STATUSES,
  setAppointmentLeadDeleted,
  updateAppointmentLead,
} from "../lib/appointmentLeads";
import { supabase } from "../lib/supabaseClient";
import "../styles/admin-dashboard.css";

function dateInClinicTimezone(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(value));
}

function formatDateTime(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(value));
}

function formatPreferredDate(value) {
  if (!value) return "Date not selected";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeZone: "Asia/Kolkata",
  }).format(new Date(`${value}T00:00:00+05:30`));
}

function getStatusLabel(value) {
  return LEAD_STATUSES.find((status) => status.value === value)?.label || value;
}

function AdminLeadsPage() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [createdDateFilter, setCreatedDateFilter] = useState("");
  const [showDeleted, setShowDeleted] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busyLeadId, setBusyLeadId] = useState("");
  const [notesDrafts, setNotesDrafts] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    async function loadLeads() {
      setLoading(true);
      setErrorMessage("");

      try {
        const result = await getAppointmentLeads({ showDeleted });
        if (active) setLeads(result);
      } catch {
        if (active) {
          setErrorMessage(
            "Unable to load appointment leads. Refresh or check Supabase access."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadLeads();
    return () => {
      active = false;
    };
  }, [showDeleted, refreshKey]);

  const sourceOptions = useMemo(
    () =>
      [...new Set(leads.map((lead) => lead.lead_source).filter(Boolean))].sort(
        (first, second) => first.localeCompare(second)
      ),
    [leads]
  );

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return leads.filter((lead) => {
      const searchableFields = [
        lead.id,
        lead.name,
        lead.phone,
        lead.email,
        lead.department,
        lead.preferred_doctor_name,
        lead.preferred_date,
        lead.preferred_time_window,
        lead.message,
        lead.lead_source,
        lead.staff_notes,
      ];
      const matchesSearch =
        !query ||
        searchableFields.some((value) =>
          String(value ?? "").toLocaleLowerCase().includes(query)
        );
      const matchesStatus =
        statusFilter === "all" || lead.status === statusFilter;
      const matchesDepartment =
        departmentFilter === "all" ||
        lead.department === departmentFilter;
      const matchesSource =
        sourceFilter === "all" || lead.lead_source === sourceFilter;
      const matchesCreatedDate =
        !createdDateFilter ||
        dateInClinicTimezone(lead.created_at) === createdDateFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesDepartment &&
        matchesSource &&
        matchesCreatedDate
      );
    });
  }, [
    leads,
    search,
    statusFilter,
    departmentFilter,
    sourceFilter,
    createdDateFilter,
  ]);

  const activeLeads = leads.filter((lead) => !lead.deleted_at);
  const today = dateInClinicTimezone(new Date().toISOString());
  const stats = [
    { label: "Total leads", value: activeLeads.length },
    {
      label: "Received today",
      value: activeLeads.filter(
        (lead) => dateInClinicTimezone(lead.created_at) === today
      ).length,
    },
    {
      label: "New enquiries",
      value: activeLeads.filter((lead) => lead.status === "new").length,
    },
    {
      label: "Confirmed",
      value: activeLeads.filter((lead) => lead.status === "confirmed").length,
    },
  ];

  async function handleStatusChange(lead, nextStatus) {
    setBusyLeadId(lead.id);
    setErrorMessage("");
    setNotice("");

    try {
      const updated = await updateAppointmentLead(lead.id, {
        status: nextStatus,
      });
      setLeads((current) =>
        current.map((item) => (item.id === lead.id ? updated : item))
      );
    } catch {
      setErrorMessage(`Unable to update the status for ${lead.name}.`);
    } finally {
      setBusyLeadId("");
    }
  }

  async function handleSaveNotes(lead) {
    const staffNotes = notesDrafts[lead.id] ?? lead.staff_notes ?? "";
    setBusyLeadId(lead.id);
    setErrorMessage("");
    setNotice("");

    try {
      const updated = await updateAppointmentLead(lead.id, { staff_notes: staffNotes });
      setLeads((current) =>
        current.map((item) => (item.id === lead.id ? updated : item))
      );
      setNotesDrafts((current) => {
        const next = { ...current };
        delete next[lead.id];
        return next;
      });
      setNotice("Staff notes saved.");
    } catch {
      setErrorMessage(`Unable to save notes for ${lead.name}.`);
    } finally {
      setBusyLeadId("");
    }
  }

  async function handleDeleteToggle(lead) {
    const deleting = !lead.deleted_at;
    const message = deleting
      ? "Move this lead to deleted records?"
      : "Restore this lead?";
    if (!window.confirm(message)) return;

    setBusyLeadId(lead.id);
    setErrorMessage("");
    setNotice("");

    try {
      const updated = await setAppointmentLeadDeleted(lead.id, deleting);
      setLeads((current) =>
        showDeleted
          ? current.map((item) => (item.id === lead.id ? updated : item))
          : current.filter((item) => item.id !== lead.id)
      );
      setNotice(deleting ? "Lead moved to deleted records." : "Lead restored.");
    } catch {
      setErrorMessage(`Unable to update the deleted state for ${lead.name}.`);
    } finally {
      setBusyLeadId("");
    }
  }

  async function handleSignOut() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setErrorMessage("Unable to sign out. Please try again.");
        return;
      }
      window.location.assign("/admin/login");
    } catch {
      setErrorMessage("Unable to sign out. Please try again.");
    }
  }

  return (
    <main className="esmi-admin-dashboard">
      <header className="esmi-admin-dashboard-header">
        <div className="esmi-admin-dashboard-container esmi-admin-header-row">
          <div>
            <span className="esmi-admin-eyebrow">ESMI administration</span>
            <h1>Appointment leads</h1>
            <p>Review enquiries, follow up with patients and track outcomes.</p>
          </div>
          <div className="esmi-admin-header-actions">
            <button
              className="esmi-admin-button esmi-admin-button--light"
              type="button"
              onClick={() => setRefreshKey((value) => value + 1)}
              disabled={loading}
            >
              <RefreshCw size={17} aria-hidden="true" />
              Refresh
            </button>
            <button
              className="esmi-admin-button esmi-admin-button--gold"
              type="button"
              onClick={() => exportAppointmentLeadsToCsv(filteredLeads)}
              disabled={!filteredLeads.length}
            >
              <Download size={17} aria-hidden="true" />
              Export CSV
            </button>
            <button
              className="esmi-admin-button esmi-admin-button--outline"
              type="button"
              onClick={handleSignOut}
            >
              <LogOut size={17} aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <section className="esmi-admin-dashboard-container esmi-admin-dashboard-body">
        {errorMessage && (
          <p className="esmi-admin-message esmi-admin-message--error" role="alert">
            {errorMessage}
          </p>
        )}
        {notice && (
          <p className="esmi-admin-message esmi-admin-message--success" role="status">
            {notice}
          </p>
        )}

        <div className="esmi-admin-stats-grid">
          {stats.map((item) => (
            <article className="esmi-admin-stat-card" key={item.label}>
              <strong>{loading ? "…" : item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>

        <div className="esmi-admin-filters">
          <label className="esmi-admin-search">
            <Search size={17} aria-hidden="true" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, phone, doctor, source or message"
              aria-label="Search appointment leads"
            />
          </label>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All statuses</option>
            {LEAD_STATUSES.map((status) => (
              <option value={status.value} key={status.value}>
                {status.label}
              </option>
            ))}
          </select>

          <select
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
            aria-label="Filter by department"
          >
            <option value="all">All departments</option>
            {LEAD_DEPARTMENTS.map((department) => (
              <option value={department} key={department}>
                {department}
              </option>
            ))}
          </select>

          <select
            value={sourceFilter}
            onChange={(event) => setSourceFilter(event.target.value)}
            aria-label="Filter by source"
          >
            <option value="all">All sources</option>
            {sourceOptions.map((source) => (
              <option value={source} key={source}>
                {source}
              </option>
            ))}
          </select>

          <label className="esmi-admin-date-filter">
            <span>Received on</span>
            <input
              type="date"
              value={createdDateFilter}
              onChange={(event) => setCreatedDateFilter(event.target.value)}
            />
          </label>

          <label className="esmi-admin-deleted-toggle">
            <input
              type="checkbox"
              checked={showDeleted}
              onChange={(event) => setShowDeleted(event.target.checked)}
            />
            Show deleted
          </label>
        </div>

        <div className="esmi-admin-table-card">
          <div className="esmi-admin-table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Lead</th>
                  <th>Patient</th>
                  <th>Request</th>
                  <th>Preferred slot</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Staff notes</th>
                  <th>Record</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="8" className="esmi-admin-empty">
                      Loading leads…
                    </td>
                  </tr>
                ) : filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="esmi-admin-empty">
                      No leads match these filters.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => {
                    const notes = notesDrafts[lead.id] ?? lead.staff_notes ?? "";
                    return (
                      <tr
                        key={lead.id}
                        className={lead.deleted_at ? "esmi-admin-row--deleted" : ""}
                      >
                        <td>
                          <strong>{lead.id.slice(0, 8)}</strong>
                          <span>{formatDateTime(lead.created_at)}</span>
                          {lead.deleted_at && (
                            <small>Deleted {formatDateTime(lead.deleted_at)}</small>
                          )}
                        </td>
                        <td>
                          <strong>{lead.name}</strong>
                          <span>{lead.phone}</span>
                          {lead.email && <span>{lead.email}</span>}
                        </td>
                        <td>
                          <strong>{lead.department || "Area not selected"}</strong>
                          <span>
                            {lead.preferred_doctor_name || "No doctor preference"}
                          </span>
                          {lead.message && (
                            <details>
                              <summary>Concern details</summary>
                              <p>{lead.message}</p>
                            </details>
                          )}
                        </td>
                        <td>
                          <strong>{formatPreferredDate(lead.preferred_date)}</strong>
                          <span>{lead.preferred_time_window || "Time not selected"}</span>
                        </td>
                        <td>
                          <span className="esmi-admin-source">
                            {lead.lead_source || "Not selected"}
                          </span>
                        </td>
                        <td>
                          <select
                            value={lead.status}
                            onChange={(event) =>
                              handleStatusChange(lead, event.target.value)
                            }
                            disabled={Boolean(lead.deleted_at) || busyLeadId === lead.id}
                            aria-label={`Status for ${lead.name}`}
                          >
                            {LEAD_STATUSES.map((status) => (
                              <option value={status.value} key={status.value}>
                                {status.label}
                              </option>
                            ))}
                          </select>
                          <small className="esmi-admin-status-label">
                            {getStatusLabel(lead.status)}
                          </small>
                        </td>
                        <td>
                          <textarea
                            value={notes}
                            onChange={(event) =>
                              setNotesDrafts((current) => ({
                                ...current,
                                [lead.id]: event.target.value,
                              }))
                            }
                            placeholder="Add internal follow-up notes"
                            rows={3}
                            disabled={Boolean(lead.deleted_at) || busyLeadId === lead.id}
                          />
                          {!lead.deleted_at && notes !== (lead.staff_notes || "") && (
                            <button
                              className="esmi-admin-small-button"
                              type="button"
                              onClick={() => handleSaveNotes(lead)}
                              disabled={busyLeadId === lead.id}
                            >
                              {busyLeadId === lead.id ? "Saving…" : "Save notes"}
                            </button>
                          )}
                        </td>
                        <td>
                          <button
                            className={`esmi-admin-record-button ${
                              lead.deleted_at
                                ? "esmi-admin-record-button--restore"
                                : ""
                            }`}
                            type="button"
                            onClick={() => handleDeleteToggle(lead)}
                            disabled={busyLeadId === lead.id}
                            aria-label={
                              lead.deleted_at ? "Restore lead" : "Move lead to deleted"
                            }
                          >
                            {lead.deleted_at ? (
                              <RotateCcw size={17} aria-hidden="true" />
                            ) : (
                              <Archive size={17} aria-hidden="true" />
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AdminLeadsPage;
