import { useState, useEffect } from "react";
import { BookOpen, Clock, CheckCircle, RefreshCw, Lightbulb, Coffee, PenTool, BookMarked } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

interface Slot {
  time: string;
  subject: string;
  topic: string;
  type: "study" | "revision" | "practice" | "break";
}

const typeIcons: Record<string, typeof BookOpen> = {
  study: BookOpen,
  revision: BookMarked,
  practice: PenTool,
  break: Coffee,
};

const typeColors: Record<string, string> = {
  study: "text-primary",
  revision: "text-accent",
  practice: "text-emerald-500",
  break: "text-muted-foreground",
};

const StudyPlanner = () => {
  const { user } = useAuth();
  const [slots, setSlots] = useState<Slot[]>([]);
  const [tips, setTips] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [onboarding, setOnboarding] = useState<{ exam_stage: string; subjects: string[]; daily_study_hours: number } | null>(null);
  const [completedSlots, setCompletedSlots] = useState<Set<number>>(new Set());

  // Load onboarding + saved plan
  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setInitializing(true);
      const [onbRes, planRes] = await Promise.all([
        supabase.from("user_onboarding").select("*").eq("user_id", user.id).maybeSingle(),
        supabase.from("study_plans").select("*").eq("user_id", user.id).maybeSingle(),
      ]);
      if (onbRes.data) {
        setOnboarding({
          exam_stage: onbRes.data.exam_stage,
          subjects: onbRes.data.subjects,
          daily_study_hours: onbRes.data.daily_study_hours,
        });
      }
      if (planRes.data) {
        setSlots((planRes.data.slots as unknown as Slot[]) || []);
        setTips((planRes.data.tips as unknown as string[]) || []);
        setCompletedSlots(new Set((planRes.data.completed_indices as unknown as number[]) || []));
      }
      setInitializing(false);
    };
    load();
  }, [user]);

  // Persist completed indices when toggled
  useEffect(() => {
    if (!user || initializing || slots.length === 0) return;
    const t = setTimeout(() => {
      supabase
        .from("study_plans")
        .update({ completed_indices: Array.from(completedSlots) })
        .eq("user_id", user.id);
    }, 400);
    return () => clearTimeout(t);
  }, [completedSlots, user, slots.length, initializing]);

  const generatePlan = async () => {
    if (!onboarding) {
      toast.error("Please complete onboarding first");
      return;
    }
    if (!user) return;
    setLoading(true);
    setCompletedSlots(new Set());
    try {
      const { data, error } = await supabase.functions.invoke("study-planner", {
        body: onboarding,
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      const newSlots = data.plan?.slots || [];
      const newTips = data.plan?.tips || [];
      setSlots(newSlots);
      setTips(newTips);

      // Upsert plan to database
      await supabase.from("study_plans").upsert(
        {
          user_id: user.id,
          slots: newSlots,
          tips: newTips,
          completed_indices: [],
          onboarding_snapshot: onboarding,
        },
        { onConflict: "user_id" }
      );

      toast.success("Study plan generated & saved!");
    } catch (e: any) {
      toast.error(e.message || "Failed to generate plan");
    } finally {
      setLoading(false);
    }
  };

  const toggleComplete = (index: number) => {
    setCompletedSlots((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  };

  const completedCount = completedSlots.size;
  const totalStudySlots = slots.filter((s) => s.type !== "break").length;

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            Study Planner
          </h1>
          <p className="text-muted-foreground mt-1">AI-generated personalized schedule based on your preferences</p>
        </div>
        <Button className="gradient-bg" onClick={generatePlan} disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
          {slots.length ? "Regenerate" : "Generate Plan"}
        </Button>
      </div>

      {onboarding && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-border bg-card p-4 shadow-card text-center animate-fade-in">
            <p className="text-sm text-muted-foreground">Daily Goal</p>
            <p className="text-2xl font-bold mt-1">{onboarding.daily_study_hours} hrs</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-card text-center animate-fade-in" style={{ animationDelay: "100ms" }}>
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-2xl font-bold mt-1 text-emerald-600">{completedCount}/{totalStudySlots || "–"}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 shadow-card text-center animate-fade-in" style={{ animationDelay: "200ms" }}>
            <p className="text-sm text-muted-foreground">Stage</p>
            <p className="text-2xl font-bold mt-1 capitalize">{onboarding.exam_stage}</p>
          </div>
        </div>
      )}

      {(loading || initializing) && (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      )}

      {!loading && !initializing && slots.length > 0 && (
        <div className="rounded-xl border border-border bg-card shadow-card divide-y divide-border">
          {slots.map((slot, i) => {
            const Icon = typeIcons[slot.type] || BookOpen;
            const completed = completedSlots.has(i);
            return (
              <div
                key={i}
                className={`flex items-center gap-4 p-4 transition-all duration-200 cursor-pointer hover:bg-muted/30 animate-fade-in ${completed ? "opacity-60" : ""}`}
                style={{ animationDelay: `${i * 60}ms` }}
                onClick={() => slot.type !== "break" && toggleComplete(i)}
              >
                <div className="shrink-0">
                  {completed ? (
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <Icon className={`h-5 w-5 ${typeColors[slot.type]}`} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-sm ${completed ? "line-through" : ""}`}>{slot.subject}</p>
                  <p className="text-xs text-muted-foreground">{slot.topic}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{slot.time}</span>
              </div>
            );
          })}
        </div>
      )}

      {!loading && !initializing && tips.length > 0 && (
        <div className="rounded-xl border border-border bg-accent/5 p-5 space-y-3 animate-fade-in">
          <h3 className="font-semibold flex items-center gap-2 text-sm">
            <Lightbulb className="h-4 w-4 text-accent" /> Tips for Today
          </h3>
          <ul className="space-y-2">
            {tips.map((tip, i) => (
              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-accent font-bold">•</span> {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      {!loading && !initializing && slots.length === 0 && (
        <div className="rounded-xl border border-dashed border-border bg-muted/30 p-12 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Click "Generate Plan" to create your AI-powered study schedule</p>
        </div>
      )}
    </div>
  );
};

export default StudyPlanner;
