import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

const SUBJECTS = [
  "History", "Geography", "Polity", "Economy", "Science & Tech",
  "Environment", "Ethics", "Essay", "International Relations", "Society",
  "Internal Security", "Disaster Management",
];

const Onboarding = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [examStage, setExamStage] = useState<string>("");
  const [subjects, setSubjects] = useState<string[]>([]);
  const [hours, setHours] = useState(4);
  const [saving, setSaving] = useState(false);

  const toggleSubject = (s: string) => {
    setSubjects((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  };

  const handleComplete = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("user_onboarding").insert({
      user_id: user.id,
      exam_stage: examStage as "prelims" | "mains" | "both",
      subjects,
      daily_study_hours: hours,
    });
    setSaving(false);
    if (error) {
      toast.error("Failed to save preferences");
      return;
    }
    toast.success("Welcome aboard! Let's start your UPSC journey.");
    // Force a page reload to refresh onboarding state
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen hero-bg flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center">
          <img src={logo} alt="Civitas AI" className="h-12 mx-auto mb-4" />
          <h1 className="text-2xl font-bold">Let's personalize your journey</h1>
          <p className="text-sm text-muted-foreground mt-1">Step {step} of 3</p>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-card p-8 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <Label className="text-base font-semibold">Which exam stage are you preparing for?</Label>
              {["prelims", "mains", "both"].map((s) => (
                <Button
                  key={s}
                  variant={examStage === s ? "default" : "outline"}
                  className={`w-full h-12 capitalize ${examStage === s ? "gradient-bg" : ""}`}
                  onClick={() => setExamStage(s)}
                >
                  {s === "both" ? "Both Prelims & Mains" : s}
                </Button>
              ))}
              <Button className="w-full gradient-bg mt-4" disabled={!examStage} onClick={() => setStep(2)}>
                Continue
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <Label className="text-base font-semibold">Select your focus subjects</Label>
              <div className="grid grid-cols-2 gap-3">
                {SUBJECTS.map((s) => (
                  <div
                    key={s}
                    className={`flex items-center gap-2 rounded-lg border p-3 cursor-pointer transition-colors ${
                      subjects.includes(s) ? "border-primary bg-primary/5" : "border-border"
                    }`}
                    onClick={() => toggleSubject(s)}
                  >
                    <Checkbox checked={subjects.includes(s)} />
                    <span className="text-sm">{s}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                <Button className="flex-1 gradient-bg" disabled={subjects.length === 0} onClick={() => setStep(3)}>
                  Continue
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <Label className="text-base font-semibold">How many hours can you study daily?</Label>
              <div className="space-y-4">
                <div className="text-center">
                  <span className="text-4xl font-bold gradient-text">{hours}</span>
                  <span className="text-muted-foreground ml-2">hours/day</span>
                </div>
                <Slider value={[hours]} onValueChange={([v]) => setHours(v)} min={1} max={12} step={1} />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1 hr</span><span>12 hrs</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                <Button className="flex-1 gradient-bg" onClick={handleComplete} disabled={saving}>
                  {saving ? "Saving..." : "Start Learning"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
