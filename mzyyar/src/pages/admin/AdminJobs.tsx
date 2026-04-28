import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { slugify } from "@/lib/slug";

interface Job {
  id: string;
  title: string;
  slug: string;
  department: string | null;
  location: string | null;
  employment_type: string | null;
  short_description: string | null;
  description: string;
  requirements: string | null;
  responsibilities: string | null;
  active: boolean;
}

const empty: Partial<Job> = {
  title: "", slug: "", department: "", location: "", employment_type: "Full-time",
  short_description: "", description: "", requirements: "", responsibilities: "", active: true,
};

const AdminJobs = () => {
  const { toast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Partial<Job>>(empty);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("jobs").select("*").order("created_at", { ascending: false });
    setJobs((data ?? []) as Job[]);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const startCreate = () => { setEditing(empty); setOpen(true); };
  const startEdit = (j: Job) => { setEditing(j); setOpen(true); };

  const handleSave = async () => {
    if (!editing.title?.trim()) { toast({ title: "Title required", variant: "destructive" }); return; }
    setSaving(true);
    try {
      const slug = editing.slug?.trim() || slugify(editing.title);
      const payload = {
        title: editing.title!.trim(),
        slug,
        department: editing.department?.trim() || null,
        location: editing.location?.trim() || null,
        employment_type: editing.employment_type?.trim() || null,
        short_description: editing.short_description?.trim() || null,
        description: editing.description ?? "",
        requirements: editing.requirements?.trim() || null,
        responsibilities: editing.responsibilities?.trim() || null,
        active: !!editing.active,
      };
      if (editing.id) {
        const { error } = await supabase.from("jobs").update(payload).eq("id", editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("jobs").insert(payload);
        if (error) throw error;
      }
      toast({ title: "Saved" });
      setOpen(false); load();
    } catch (err: any) {
      toast({ title: "Save failed", description: err.message, variant: "destructive" });
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this job?")) return;
    const { error } = await supabase.from("jobs").delete().eq("id", id);
    if (error) toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Deleted" }); load(); }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-navy">Jobs</h1>
          <p className="text-sm text-foreground-muted">{jobs.length} total</p>
        </div>
        <Button variant="teal" onClick={startCreate}><Plus className="h-4 w-4" /> New job</Button>
      </div>

      <div className="rounded-md border border-border bg-card overflow-hidden">
        {loading ? (
          <p className="p-8 text-center text-foreground-muted">Loading…</p>
        ) : jobs.length === 0 ? (
          <p className="p-12 text-center text-foreground-muted">No jobs yet. Add your first opening.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-background-soft text-left text-xs uppercase tracking-wider text-foreground-muted">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3 hidden md:table-cell">Department</th>
                <th className="px-4 py-3 hidden md:table-cell">Location</th>
                <th className="px-4 py-3 hidden lg:table-cell">Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((j) => (
                <tr key={j.id} className="border-t border-border">
                  <td className="px-4 py-3 font-medium text-navy">{j.title}<div className="text-xs text-foreground-muted">/{j.slug}</div></td>
                  <td className="px-4 py-3 hidden md:table-cell text-foreground-muted">{j.department || "—"}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-foreground-muted">{j.location || "—"}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-foreground-muted">{j.employment_type || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs ${j.active ? "bg-teal/15 text-teal" : "bg-background-soft text-foreground-muted"}`}>
                      {j.active ? "Active" : "Closed"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => startEdit(j)}><Pencil className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(j.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editing.id ? "Edit job" : "New job"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={editing.title ?? ""} onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })} />
            </div>
            <div className="space-y-2">
              <Label>Slug</Label>
              <Input value={editing.slug ?? ""} onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Department</Label>
                <Input value={editing.department ?? ""} onChange={(e) => setEditing({ ...editing, department: e.target.value })} placeholder="e.g. Engineering" />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input value={editing.location ?? ""} onChange={(e) => setEditing({ ...editing, location: e.target.value })} placeholder="e.g. Amman, Jordan" />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <select
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={editing.employment_type ?? "Full-time"}
                  onChange={(e) => setEditing({ ...editing, employment_type: e.target.value })}
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Short description</Label>
              <Textarea rows={2} value={editing.short_description ?? ""} onChange={(e) => setEditing({ ...editing, short_description: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Full description</Label>
              <Textarea rows={6} value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Responsibilities</Label>
              <Textarea rows={5} value={editing.responsibilities ?? ""} onChange={(e) => setEditing({ ...editing, responsibilities: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Requirements</Label>
              <Textarea rows={5} value={editing.requirements ?? ""} onChange={(e) => setEditing({ ...editing, requirements: e.target.value })} />
            </div>
            <div className="flex items-center gap-3">
              <Switch checked={!!editing.active} onCheckedChange={(v) => setEditing({ ...editing, active: v })} />
              <Label>Active (accepting applications)</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="teal" onClick={handleSave} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminJobs;