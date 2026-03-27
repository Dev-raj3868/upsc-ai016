import { Newspaper } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const articles = [
  {
    title: "Supreme Court ruling on Governor's powers in State legislation",
    syllabus: "GS-II: Polity",
    keyPoints: ["Article 200 interpretation", "Federal balance", "Judicial review scope"],
    date: "Today",
  },
  {
    title: "India's renewable energy capacity crosses 200 GW milestone",
    syllabus: "GS-III: Economy",
    keyPoints: ["Solar mission targets", "Green hydrogen policy", "COP commitments"],
    date: "Today",
  },
  {
    title: "UNESCO adds new Indian site to World Heritage List",
    syllabus: "GS-I: Culture",
    keyPoints: ["Cultural heritage criteria", "Conservation challenges", "Tourism impact"],
    date: "Yesterday",
  },
];

const CurrentAffairs = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Newspaper className="h-6 w-6 text-primary" />
          Current Affairs
        </h1>
        <p className="text-muted-foreground mt-1">Daily news mapped to UPSC syllabus</p>
      </div>

      <div className="space-y-4">
        {articles.map((a, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-5 shadow-card space-y-3">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold">{a.title}</h3>
              <Badge variant="secondary" className="shrink-0">{a.date}</Badge>
            </div>
            <Badge className="gradient-bg">{a.syllabus}</Badge>
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Key Points:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                {a.keyPoints.map((kp) => (
                  <li key={kp}>• {kp}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurrentAffairs;
