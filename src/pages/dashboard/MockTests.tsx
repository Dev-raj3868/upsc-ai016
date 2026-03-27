import { ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const mockTests = [
  { title: "Prelims GS Paper I - Set 12", questions: 100, time: "2 hrs", score: 72, status: "completed" },
  { title: "CSAT Practice Test 5", questions: 80, time: "2 hrs", score: 65, status: "completed" },
  { title: "Polity Subject Test", questions: 50, time: "1 hr", score: null, status: "available" },
  { title: "Economy Full Mock", questions: 100, time: "2 hrs", score: null, status: "available" },
];

const MockTests = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ClipboardCheck className="h-6 w-6 text-primary" />
          Mock Tests
        </h1>
        <p className="text-muted-foreground mt-1">Practice tests with detailed AI-powered analysis</p>
      </div>

      <div className="space-y-4">
        {mockTests.map((t, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-5 shadow-card flex items-center justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <h3 className="font-semibold text-sm">{t.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">
                {t.questions} questions · {t.time}
              </p>
              {t.score !== null && (
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Score</span>
                    <span className="font-semibold">{t.score}%</span>
                  </div>
                  <Progress value={t.score} className="h-2" />
                </div>
              )}
            </div>
            <Button
              variant={t.status === "completed" ? "outline" : "default"}
              size="sm"
              className={t.status === "available" ? "gradient-bg" : ""}
            >
              {t.status === "completed" ? "View Analysis" : "Start Test"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MockTests;
