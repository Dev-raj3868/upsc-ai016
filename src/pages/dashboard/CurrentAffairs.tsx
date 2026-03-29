import { useState } from "react";
import { Newspaper, RefreshCw, BookOpen, LinkIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

interface Article {
  title: string;
  syllabus: string;
  summary: string;
  keyPoints: string[];
  pyqConnection: string;
}

const syllabusColors: Record<string, string> = {
  "GS-I": "bg-amber-100 text-amber-700",
  "GS-II": "bg-blue-100 text-blue-700",
  "GS-III": "bg-emerald-100 text-emerald-700",
  "GS-IV": "bg-purple-100 text-purple-700",
};

const getSyllabusColor = (syllabus: string) => {
  for (const [key, color] of Object.entries(syllabusColors)) {
    if (syllabus.includes(key)) return color;
  }
  return "bg-muted text-muted-foreground";
};

const CurrentAffairs = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchArticles = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("current-affairs");
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setArticles(data.articles || []);
      toast.success("Current affairs updated!");
    } catch (e: any) {
      toast.error(e.message || "Failed to fetch current affairs");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-primary" />
            Current Affairs
          </h1>
          <p className="text-muted-foreground mt-1">AI-summarized daily news mapped to UPSC syllabus</p>
        </div>
        <Button className="gradient-bg" onClick={fetchArticles} disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
          {articles.length ? "Refresh" : "Load Today's News"}
        </Button>
      </div>

      {loading && (
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-40 w-full rounded-xl" />
          ))}
        </div>
      )}

      {!loading && articles.length > 0 && (
        <div className="space-y-4">
          {articles.map((a, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card p-5 shadow-card space-y-3 hover:shadow-elevated transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold">{a.title}</h3>
                <Badge className={getSyllabusColor(a.syllabus)} variant="secondary">{a.syllabus}</Badge>
              </div>

              <p className="text-sm text-muted-foreground">{a.summary}</p>

              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Key Points:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {a.keyPoints.map((kp, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span> {kp}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-2 bg-accent/5 rounded-lg p-3">
                <LinkIcon className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-accent mb-0.5">PYQ Connection</p>
                  <p className="text-xs text-muted-foreground">{a.pyqConnection}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && articles.length === 0 && (
        <div className="rounded-xl border border-dashed border-border bg-muted/30 p-12 text-center">
          <Newspaper className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Click "Load Today's News" to get AI-curated current affairs</p>
        </div>
      )}
    </div>
  );
};

export default CurrentAffairs;
