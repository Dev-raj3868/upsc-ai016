import { BookOpen, Clock, CheckCircle } from "lucide-react";

const todayPlan = [
  { time: "6:00 AM - 8:00 AM", subject: "Indian Polity", topic: "Fundamental Rights & DPSP", status: "done" },
  { time: "8:30 AM - 10:30 AM", subject: "Current Affairs", topic: "Daily news analysis + MCQs", status: "current" },
  { time: "11:00 AM - 1:00 PM", subject: "Geography", topic: "Indian Monsoon System", status: "upcoming" },
  { time: "2:00 PM - 3:30 PM", subject: "Answer Writing", topic: "Practice 2 GS-II questions", status: "upcoming" },
  { time: "4:00 PM - 5:30 PM", subject: "Economy", topic: "Monetary Policy & RBI", status: "upcoming" },
  { time: "6:00 PM - 7:00 PM", subject: "Revision", topic: "Polity notes + flash cards", status: "upcoming" },
];

const StudyPlanner = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          Study Planner
        </h1>
        <p className="text-muted-foreground mt-1">Your personalized daily schedule based on your goals</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 shadow-card text-center">
          <p className="text-sm text-muted-foreground">Today's Goal</p>
          <p className="text-2xl font-bold mt-1">6 hrs</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 shadow-card text-center">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-2xl font-bold mt-1 text-emerald-600">2 hrs</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 shadow-card text-center">
          <p className="text-sm text-muted-foreground">Subjects Today</p>
          <p className="text-2xl font-bold mt-1">5</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-card divide-y divide-border">
        {todayPlan.map((slot, i) => (
          <div
            key={i}
            className={`flex items-center gap-4 p-4 ${
              slot.status === "current" ? "bg-primary/5" : ""
            }`}
          >
            <div className="shrink-0">
              {slot.status === "done" ? (
                <CheckCircle className="h-5 w-5 text-emerald-500" />
              ) : slot.status === "current" ? (
                <Clock className="h-5 w-5 text-primary animate-pulse" />
              ) : (
                <div className="h-5 w-5 rounded-full border-2 border-border" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">{slot.subject}</p>
              <p className="text-xs text-muted-foreground">{slot.topic}</p>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{slot.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyPlanner;
