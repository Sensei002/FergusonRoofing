"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { removeCmsEntry, saveCmsEntry, updateLeadStatus } from "@/lib/actions";
import type { CmsEntry, EntryType, Lead } from "@/lib/types";

const tabs: { type: EntryType | "leads"; label: string }[] = [
  { type: "pages", label: "Pages" },
  { type: "services", label: "Services" },
  { type: "materials", label: "Materials" },
  { type: "projects", label: "Projects" },
  { type: "testimonials", label: "Testimonials" },
  { type: "faqs", label: "FAQs" },
  { type: "site_settings", label: "Business settings" },
  { type: "leads", label: "Enquiries" }
];

type Draft = {
  type: EntryType;
  slug: string;
  title: string;
  summary: string;
  body: string;
  imageUrl: string;
  dataJson: string;
  published: boolean;
  sortOrder: number;
  hasOverride: boolean;
};

function fromEntry(entry?: CmsEntry, type: EntryType = "services"): Draft {
  if (!entry) return {
    type, slug: "", title: "", summary: "", body: "", imageUrl: "",
    dataJson: "{}", published: false, sortOrder: 0, hasOverride: false
  };
  return {
    type: entry.type, slug: entry.slug, title: entry.title, summary: entry.summary ?? "",
    body: entry.body ?? "", imageUrl: entry.imageUrl ?? "",
    dataJson: JSON.stringify(entry.data ?? {}, null, 2),
    published: entry.published, sortOrder: entry.sortOrder, hasOverride: Boolean(entry.id)
  };
}

export function AdminDashboard({ initialEntries, initialLeads, databaseConfigured }: {
  initialEntries: CmsEntry[];
  initialLeads: Lead[];
  databaseConfigured: boolean;
}) {
  const router = useRouter();
  const [entries, setEntries] = useState(initialEntries);
  const [leads, setLeads] = useState(initialLeads);
  const [tab, setTab] = useState<EntryType | "leads">("services");
  const [draft, setDraft] = useState<Draft>(() => fromEntry(initialEntries.find((item) => item.type === "services")));
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const visibleEntries = useMemo(() => entries.filter((item) => item.type === tab), [entries, tab]);
  const extraFields = useMemo(() => {
    try {
      const value: unknown = JSON.parse(draft.dataJson || "{}");
      return typeof value === "object" && value !== null && !Array.isArray(value) ? value as Record<string, unknown> : {};
    } catch {
      return {};
    }
  }, [draft.dataJson]);

  function setExtraField(key: string, value: string) {
    setDraft((current) => {
      let data: Record<string, unknown> = {};
      try {
        const parsed: unknown = JSON.parse(current.dataJson || "{}");
        if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) data = parsed as Record<string, unknown>;
      } catch {
        data = {};
      }
      return { ...current, dataJson: JSON.stringify({ ...data, [key]: value }, null, 2) };
    });
  }

  function selectTab(next: EntryType | "leads") {
    setTab(next);
    setMessage("");
    if (next !== "leads") setDraft(fromEntry(entries.find((item) => item.type === next), next));
  }

  function selectEntry(entry: CmsEntry) {
    setDraft(fromEntry(entry));
    setMessage("");
  }

  function startNew() {
    if (tab === "leads") return;
    setDraft(fromEntry(undefined, tab));
    setMessage("New item — choose a unique URL slug before saving.");
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await saveCmsEntry({
        type: draft.type, slug: draft.slug, title: draft.title, summary: draft.summary || null,
        body: draft.body || null, imageUrl: draft.imageUrl || null, dataJson: draft.dataJson,
        published: draft.published, sortOrder: Number(draft.sortOrder)
      });
      const saved: CmsEntry = {
        id: draft.hasOverride ? (entries.find((item) => item.type === draft.type && item.slug === draft.slug)?.id ?? "saved") : "saved",
        type: draft.type, slug: draft.slug, title: draft.title, summary: draft.summary || null,
        body: draft.body || null, imageUrl: draft.imageUrl || null,
        data: JSON.parse(draft.dataJson || "{}") as Record<string, unknown>,
        published: draft.published, sortOrder: Number(draft.sortOrder)
      };
      setEntries((current) => {
        const filtered = current.filter((item) => !(item.type === saved.type && item.slug === saved.slug));
        return [...filtered, saved].sort((a, b) => a.sortOrder - b.sortOrder);
      });
      setDraft({ ...draft, hasOverride: true });
      setMessage("Saved. Published pages will use this content.");
      router.refresh();
    } catch (issue) {
      setMessage(issue instanceof Error ? issue.message : "Could not save this item.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!draft.hasOverride) return;
    setBusy(true);
    setMessage("");
    try {
      await removeCmsEntry(draft.type, draft.slug);
      const fallback = initialEntries.find((item) => item.type === draft.type && item.slug === draft.slug && !item.id);
      setEntries((current) => {
        const remaining = current.filter((item) => !(item.type === draft.type && item.slug === draft.slug));
        return fallback ? [...remaining, fallback] : remaining;
      });
      setDraft(fromEntry(fallback, draft.type));
      setMessage("Saved override removed. Reloading the current starter content.");
      router.refresh();
      window.location.reload();
    } catch (issue) {
      setMessage(issue instanceof Error ? issue.message : "Could not remove this item.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="admin-shell">
      <div className="wrap">
        <div className="admin-top">
          <div>
            <p className="eyebrow"><span className="eyebrow-line dark-line" />FERGUSON ROOFING · PRIVATE ADMIN</p>
            <h1>Website manager</h1>
            <p>Manage the content customers see and keep project enquiries organized.</p>
          </div>
          <div className="admin-actions">
            <a className="admin-secondary" href="/" target="_blank" rel="noreferrer">View website ↗</a>
            <button className="admin-secondary" type="button" onClick={logout}>Sign out</button>
          </div>
        </div>

        {!databaseConfigured && <div className="admin-warning"><strong>Database not connected.</strong> You can inspect the starter content, but edits and enquiries cannot persist until DATABASE_URL is configured and <code>pnpm db:push</code> has been run.</div>}

        <div className="admin-tabs" role="tablist" aria-label="Website content sections">
          {tabs.map((item) => <button key={item.type} type="button" role="tab" aria-selected={tab === item.type} className={tab === item.type ? "active" : ""} onClick={() => selectTab(item.type)}>{item.label}{item.type === "leads" ? " (" + leads.length + ")" : ""}</button>)}
        </div>

        {tab === "leads" ? (
          <section className="admin-leads">
            <div className="admin-panel"><h2>Project enquiries</h2><p className="form-privacy">The newest 100 enquiries are shown here. Update the status as your team follows up.</p></div>
            {leads.length ? leads.map((lead) => <LeadEditor key={lead.id} lead={lead} onUpdate={async (status, notes) => {
              await updateLeadStatus(lead.id, status, notes);
              setLeads((current) => current.map((item) => item.id === lead.id ? { ...item, status, adminNotes: notes } : item));
            }} />) : <div className="admin-panel admin-empty">No enquiries have been submitted yet.</div>}
          </section>
        ) : (
          <div className="admin-layout">
            <aside className="admin-panel">
              <div className="admin-top"><div><h2>{tabs.find((item) => item.type === tab)?.label}</h2><p>{visibleEntries.length} content items</p></div><button className="button button-copper" type="button" onClick={startNew}>+ New</button></div>
              <div className="admin-list">
                {visibleEntries.map((entry) => <button key={entry.type + ":" + entry.slug} type="button" onClick={() => selectEntry(entry)} className={draft.slug === entry.slug && draft.type === entry.type ? "active" : ""}><strong>{entry.title}</strong><small>{entry.slug} · {entry.published ? "Published" : "Draft"}{entry.id ? "" : " · starter content"}</small></button>)}
                {!visibleEntries.length && <p className="admin-empty">No items yet. Create the first one.</p>}
              </div>
            </aside>

            <section className="admin-panel admin-editor">
              <h2>{draft.slug ? "Edit content" : "Create content"}</h2>
              <form onSubmit={save}>
                <label>Content type<select value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value as EntryType })}>{tabs.filter((item) => item.type !== "leads").map((item) => <option key={item.type} value={item.type}>{item.label}</option>)}</select></label>
                <div className="admin-inline">
                  <label>URL slug<input disabled={draft.hasOverride} value={draft.slug} onChange={(event) => setDraft({ ...draft, slug: event.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") })} placeholder="example-page" required /></label>
                  <label>Display order<input type="number" min={0} max={9999} value={draft.sortOrder} onChange={(event) => setDraft({ ...draft, sortOrder: Number(event.target.value) })} /></label>
                </div>
                <label>Title / heading<input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} maxLength={240} required /></label>
                <label>Short description / excerpt<textarea rows={3} value={draft.summary} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} /></label>
                <label>Main content / answer<textarea rows={7} value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })} /></label>
                <label>Image URL<input type="url" value={draft.imageUrl} onChange={(event) => setDraft({ ...draft, imageUrl: event.target.value })} placeholder="https://images.unsplash.com/…" /></label>
                {draft.type === "site_settings" && <fieldset className="settings-fields">
                  <legend>Business details and homepage hero</legend>
                  <div className="admin-inline">
                    <label>Primary phone<input value={String(extraFields.phone ?? "")} onChange={(event) => setExtraField("phone", event.target.value)} /></label>
                    <label>Additional phone<input value={String(extraFields.additionalPhone ?? "")} onChange={(event) => setExtraField("additionalPhone", event.target.value)} /></label>
                    <label>Public email<input type="email" value={String(extraFields.email ?? "")} onChange={(event) => setExtraField("email", event.target.value)} /></label>
                    <label>Lead notification email<input type="email" value={String(extraFields.leadNotificationEmail ?? extraFields.email ?? "")} onChange={(event) => setExtraField("leadNotificationEmail", event.target.value)} /></label>
                    <label>Mailing address<input value={String(extraFields.address ?? "")} onChange={(event) => setExtraField("address", event.target.value)} /></label>
                    <label>Service area<input value={String(extraFields.serviceArea ?? "")} onChange={(event) => setExtraField("serviceArea", event.target.value)} /></label>
                    <label>Hero eyebrow<input value={String(extraFields.eyebrow ?? "")} onChange={(event) => setExtraField("eyebrow", event.target.value)} /></label>
                  </div>
                  <label>Homepage headline<input value={String(extraFields.heroTitle ?? "")} onChange={(event) => setExtraField("heroTitle", event.target.value)} /></label>
                  <label>Homepage supporting text<textarea rows={3} value={String(extraFields.heroDescription ?? "")} onChange={(event) => setExtraField("heroDescription", event.target.value)} /></label>
                  <label>Hero photograph URL<input type="url" value={String(extraFields.heroImageUrl ?? "")} onChange={(event) => setExtraField("heroImageUrl", event.target.value)} placeholder="https://…" /></label>
                  <hr />
                  <h3>Homepage story section</h3>
                  <label>Eyebrow<input value={String(extraFields.introEyebrow ?? "")} onChange={(event) => setExtraField("introEyebrow", event.target.value)} /></label>
                  <label>Headline (use | to split the highlighted second line)<input value={String(extraFields.introTitle ?? "")} onChange={(event) => setExtraField("introTitle", event.target.value)} /></label>
                  <label>Story text<textarea rows={4} value={String(extraFields.introBody ?? "")} onChange={(event) => setExtraField("introBody", event.target.value)} /></label>
                  <label>Story photograph URL<input type="url" value={String(extraFields.introImageUrl ?? "")} onChange={(event) => setExtraField("introImageUrl", event.target.value)} placeholder="https://images.unsplash.com/…" /></label>
                  <hr />
                  <h3>Craftsmanship section</h3>
                  <label>Eyebrow<input value={String(extraFields.craftsmanshipEyebrow ?? "")} onChange={(event) => setExtraField("craftsmanshipEyebrow", event.target.value)} /></label>
                  <label>Headline (use | to separate the three lines)<input value={String(extraFields.craftsmanshipTitle ?? "")} onChange={(event) => setExtraField("craftsmanshipTitle", event.target.value)} /></label>
                  <label>Section text<textarea rows={4} value={String(extraFields.craftsmanshipBody ?? "")} onChange={(event) => setExtraField("craftsmanshipBody", event.target.value)} /></label>
                  <label>Craftsmanship photograph URL<input type="url" value={String(extraFields.craftsmanshipImageUrl ?? "")} onChange={(event) => setExtraField("craftsmanshipImageUrl", event.target.value)} placeholder="https://images.unsplash.com/…" /></label>
                  <hr />
                  <h3>Closing estimate section</h3>
                  <label>Eyebrow<input value={String(extraFields.ctaEyebrow ?? "")} onChange={(event) => setExtraField("ctaEyebrow", event.target.value)} /></label>
                  <label>Headline (use | to separate the two lines)<input value={String(extraFields.ctaTitle ?? "")} onChange={(event) => setExtraField("ctaTitle", event.target.value)} /></label>
                  <label>Supporting text<textarea rows={3} value={String(extraFields.ctaBody ?? "")} onChange={(event) => setExtraField("ctaBody", event.target.value)} /></label>
                  <label>Closing section photograph URL<input type="url" value={String(extraFields.ctaImageUrl ?? "")} onChange={(event) => setExtraField("ctaImageUrl", event.target.value)} placeholder="https://images.unsplash.com/…" /></label>
                </fieldset>}
                <label>Additional fields (JSON)<textarea rows={6} spellCheck={false} value={draft.dataJson} onChange={(event) => setDraft({ ...draft, dataJson: event.target.value })} /></label>
                <label className="admin-check"><input type="checkbox" checked={draft.published} onChange={(event) => setDraft({ ...draft, published: event.target.checked })} /> Published on the public website</label>
                <div className="admin-actions">
                  <button className="button button-copper" type="submit" disabled={busy || !databaseConfigured}>{busy ? "Saving…" : "Save changes"} <span>↗</span></button>
                  {draft.hasOverride && <button className="admin-danger" type="button" onClick={remove} disabled={busy || !databaseConfigured}>Remove saved override</button>}
                  <button className="admin-secondary" type="button" onClick={startNew}>New item</button>
                </div>
              </form>
              {message && <p className="form-status" role="status">{message}</p>}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

function LeadEditor({ lead, onUpdate }: { lead: Lead; onUpdate: (status: string, notes: string) => Promise<void> }) {
  const [status, setStatus] = useState(lead.status);
  const [notes, setNotes] = useState(lead.adminNotes ?? "");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  async function save() {
    setBusy(true);
    setSaved(false);
    try {
      await onUpdate(status, notes);
      setSaved(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="admin-lead">
      <div className="admin-lead-head"><div><strong>{lead.name}</strong><div className="form-privacy">{new Date(lead.createdAt).toLocaleString("en-US")}</div></div><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label={"Status for " + lead.name}><option value="new">New</option><option value="contacted">Contacted</option><option value="quoted">Quoted</option><option value="won">Won</option><option value="closed">Closed</option></select></div>
      <p><a href={"mailto:" + lead.email}>{lead.email}</a> · <a href={"tel:" + lead.phone.replace(/[^+0-9]/g, "")}>{lead.phone}</a><br />{lead.service} · {lead.propertyType || "Property type not specified"} · {lead.zipCode || "ZIP not supplied"}</p>
      <p>{lead.message}</p>
      <label className="admin-editor">Internal notes<textarea rows={2} value={notes} onChange={(event) => setNotes(event.target.value)} /></label>
      <button className="admin-secondary" type="button" disabled={busy} onClick={save}>{busy ? "Saving…" : saved ? "Saved" : "Save lead update"}</button>
    </article>
  );
}
