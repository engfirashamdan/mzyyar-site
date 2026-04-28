import { useEffect, useState } from "react";
import { Download, Trash2, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { formatDate } from "@/lib/slug";

interface App {
  id: string;
  job_title: string;
  full_name: string;
  email: string;
  phone: string;
  years_experience: string | null;
  cover_letter: string | null;
  cv_url: string | null;
  created_at: string;
}

const AdminApplications = () => {
  const { toast } = useToast();
  const [apps, setApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from("job_applications").select("*").order("created_at", { ascending: false });
    setApps((data ?? []) as App[]);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const downloadCv = async (path: string, name: string) => {
    const { data, error } = await supabase.storage.from("cvs").createSignedUrl(path, 60 * 5);
    if (error || !data) {
      toast({ title: "Could not generate download link", description: error?.message, variant: "destructive" });
      return;
    }
    const a = document.createElement("a");
    a.href = data.signedUrl;
    a.download = `${name}-CV`;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this application?")) return;
    const { error } = await supabase.from("job_applications").delete().eq("id", id);
    if (error) toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Deleted" }); load(); }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl text-navy">Applications</h1>
        <p className="text-sm text-foreground-muted">{apps.length} total</p>
      </div>

      <div className="space-y-3">
        {loading ? (
          <p className="p-8 text-center text-foreground-muted">Loading…</p>
        ) : apps.length === 0 ? (
          <div className="rounded-md border border-border bg-card p-12 text-center text-foreground-muted">
            No applications yet.
          </div>
        ) : (
          apps.map((a) => (
            <article key={a.id} className="rounded-md border border-border bg-card p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div className="flex-1 min-w-0">
                  <h2 className="font-display text-lg font-semibold text-navy">{a.full_name}</h2>
                  <p className="text-sm text-teal">{a.job_title}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground-muted">
                    <a href={`mailto:${a.email}`} className="inline-flex items-center gap-1.5 hover:text-teal">
                      <Mail className="h-3.5 w-3.5" /> {a.email}
                    </a>
                    <a href={`tel:${a.phone}`} className="inline-flex items-center gap-1.5 hover:text-teal">
                      <Phone className="h-3.5 w-3.5" /> {a.phone}
                    </a>
                    {a.years_experience && <span>· {a.years_experience} yrs</span>}
                    <span>· {formatDate(a.created_at)}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {a.cv_url && (
                    <Button variant="outline" size="sm" onClick={() => downloadCv(a.cv_url!, a.full_name)}>
                      <Download className="h-4 w-4" /> CV
                    </Button>
                  )}
                  {a.cover_letter && (
                    <Button variant="outline" size="sm" onClick={() => setExpanded(expanded === a.id ? null : a.id)}>
                      {expanded === a.id ? "Hide letter" : "View letter"}
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(a.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
              {expanded === a.id && a.cover_letter && (
                <div className="mt-4 rounded-md bg-background-soft p-4 text-sm text-foreground whitespace-pre-wrap">
                  {a.cover_letter}
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminApplications;