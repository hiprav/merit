"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export type DashboardEnquiry = {
  id: string; fullName: string; whatsappNumber: string; email: string; currentCity: string;
  highestAcademicQualification: string; preferredStudyLevel: string; preferredIntake: string;
  status: string; notes: string; createdAt: string; updatedAt: string;
};

const statusLabels: Record<string, string> = { new: "New", contacted: "Contacted", in_progress: "In progress", closed: "Closed" };

export default function AdminDashboard({ user, enquiries: initialEnquiries, stats: initialStats }: { user: { name: string; email: string }; enquiries: DashboardEnquiry[]; stats: Record<string, number> }) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [stats, setStats] = useState(initialStats);
  const [selected, setSelected] = useState<DashboardEnquiry | null>(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const filtered = enquiries.filter((enquiry) => (filter === "all" || enquiry.status === filter) && `${enquiry.fullName} ${enquiry.email} ${enquiry.currentCity}`.toLowerCase().includes(search.toLowerCase()));

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  async function updateEnquiry(id: string, values: { status?: string; notes?: string }) {
    const response = await fetch(`/api/admin/enquiries/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    if (!response.ok) return;
    const result = (await response.json()) as { enquiry: DashboardEnquiry };
    setSelected(result.enquiry);
    setEnquiries((current) => current.map((item) => item.id === id ? result.enquiry : item));
    router.refresh();
  }

  async function deleteEnquiry() {
    if (!selected) return;
    const response = await fetch(`/api/admin/enquiries/${selected.id}`, { method: "DELETE" });
    if (!response.ok) return;
    const deletedId = selected.id;
    setEnquiries((current) => current.filter((item) => item.id !== deletedId));
    setStats((current) => ({ ...current, [selected.status]: Math.max((current[selected.status] ?? 1) - 1, 0) }));
    setSelected(null);
    router.refresh();
  }

  return <main className="admin-shell">
    <header className="admin-header"><Link href="/" className="admin-logo">MERIT<span>.</span></Link><div className="admin-user"><span>{user.name}</span><button type="button" onClick={logout}>Log out</button></div></header>
    <section className="admin-content"><div className="admin-heading"><div><p className="admin-kicker">Operations dashboard</p><h1>Good morning, {user.name.split(" ")[0]}.</h1><p className="admin-muted">Keep every student conversation moving forward.</p></div><Link className="button button-admin" href="/">View website ↗</Link></div>
      <div className="admin-stats"><div><span>Total enquiries</span><strong>{enquiries.length}</strong></div><div><span>New</span><strong>{stats.new ?? 0}</strong></div><div><span>In progress</span><strong>{stats.in_progress ?? 0}</strong></div><div><span>Closed</span><strong>{stats.closed ?? 0}</strong></div></div>
      <section className="admin-panel"><div className="admin-panel-heading"><div><p className="admin-kicker">Student pipeline</p><h2>All enquiries</h2></div><div className="admin-tools"><input aria-label="Search enquiries" placeholder="Search by name or city" value={search} onChange={(event) => setSearch(event.target.value)} /><select aria-label="Filter enquiries" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All statuses</option><option value="new">New</option><option value="contacted">Contacted</option><option value="in_progress">In progress</option><option value="closed">Closed</option></select></div></div>
        {filtered.length === 0 ? <div className="admin-empty">No enquiries match this view.</div> : <div className="enquiry-table"><div className="table-row table-head"><span>Student</span><span>Study plan</span><span>Location</span><span>Status</span><span>Received</span></div>{filtered.map((enquiry) => <button className="table-row table-item" key={enquiry.id} type="button" onClick={() => setSelected(enquiry)}><span><strong>{enquiry.fullName}</strong><small>{enquiry.email}</small></span><span>{enquiry.preferredStudyLevel}</span><span>{enquiry.currentCity}</span><span><b className={`status status-${enquiry.status}`}>{statusLabels[enquiry.status] ?? enquiry.status}</b></span><span>{new Date(enquiry.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span></button>)}</div>}
      </section>
    </section>
    {selected && <div className="admin-detail-backdrop" onClick={() => setSelected(null)}><aside className="admin-detail" role="dialog" aria-modal="true" aria-labelledby="enquiry-detail-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" onClick={() => setSelected(null)} aria-label="Close enquiry details">×</button><p className="admin-kicker">Enquiry detail</p><h2 id="enquiry-detail-title">{selected.fullName}</h2><p className="admin-muted">Received {new Date(selected.createdAt).toLocaleString("en-GB")}</p><div className="detail-grid"><div><span>Email</span><a href={`mailto:${selected.email}`}>{selected.email}</a></div><div><span>WhatsApp</span><a href={`https://wa.me/${selected.whatsappNumber.replace(/\D/g, "")}`}>{selected.whatsappNumber}</a></div><div><span>Current city</span><strong>{selected.currentCity}</strong></div><div><span>Qualification</span><strong>{selected.highestAcademicQualification}</strong></div><div><span>Study level</span><strong>{selected.preferredStudyLevel}</strong></div><div><span>Preferred intake</span><strong>{selected.preferredIntake}</strong></div></div><label className="detail-label">Status<select value={selected.status} onChange={(event) => updateEnquiry(selected.id, { status: event.target.value })}>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label className="detail-label">Internal notes<textarea defaultValue={selected.notes} onBlur={(event) => updateEnquiry(selected.id, { notes: event.target.value })} placeholder="Add a note for your team..." /></label><button className="delete-enquiry" type="button" onClick={deleteEnquiry}>Delete enquiry</button></aside></div>}
  </main>;
}
