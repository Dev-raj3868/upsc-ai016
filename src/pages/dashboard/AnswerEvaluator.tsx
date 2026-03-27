import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, CheckCircle, AlertTriangle, Lightbulb, Target } from "lucide-react";

const AnswerEvaluator = () => {
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (answer.trim()) setSubmitted(true);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Answer Evaluator
        </h1>
        <p className="text-muted-foreground mt-1">Submit your answer and get UPSC-standard AI feedback</p>
      </div>

      {!submitted ? (
        <div className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Question Type</Label>
              <Select defaultValue="gs">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="gs">General Studies</SelectItem>
                  <SelectItem value="essay">Essay</SelectItem>
                  <SelectItem value="optional">Optional Subject</SelectItem>
                  <SelectItem value="ethics">Ethics</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Word Limit</Label>
              <Select defaultValue="250">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="150">150 words</SelectItem>
                  <SelectItem value="250">250 words</SelectItem>
                  <SelectItem value="500">500 words</SelectItem>
                  <SelectItem value="1000">1000+ words (Essay)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Your Question (optional)</Label>
            <Textarea placeholder="Paste the question here..." className="min-h-[60px]" />
          </div>

          <div className="space-y-2">
            <Label>Your Answer</Label>
            <Textarea
              placeholder="Write your answer here..."
              className="min-h-[200px]"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </div>

          <Button className="gradient-bg" onClick={handleSubmit} disabled={!answer.trim()}>
            <Sparkles className="h-4 w-4 mr-2" />
            Evaluate Answer
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Evaluation Result</h2>
              <div className="gradient-bg rounded-full px-4 py-2">
                <span className="text-primary-foreground font-bold text-lg">7.5/10</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-border p-4 space-y-2">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500" /> Strengths
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Good understanding of the topic</li>
                  <li>• Well-structured introduction</li>
                  <li>• Relevant examples cited</li>
                </ul>
              </div>

              <div className="rounded-lg border border-border p-4 space-y-2">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" /> Weaknesses
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Conclusion needs more depth</li>
                  <li>• Missing constitutional perspective</li>
                  <li>• Could include more data points</li>
                </ul>
              </div>

              <div className="rounded-lg border border-border p-4 space-y-2">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-primary" /> Suggestions
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Add a multi-dimensional conclusion</li>
                  <li>• Reference relevant committee reports</li>
                  <li>• Include a diagram or flowchart reference</li>
                </ul>
              </div>

              <div className="rounded-lg border border-border p-4 space-y-2">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Target className="h-4 w-4 text-accent" /> UPSC Relevance
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Aligns with GS Paper II syllabus</li>
                  <li>• Similar question asked in CSE 2023</li>
                  <li>• Focus on governance aspect</li>
                </ul>
              </div>
            </div>
          </div>

          <Button variant="outline" onClick={() => { setSubmitted(false); setAnswer(""); }}>
            Evaluate Another Answer
          </Button>
        </div>
      )}
    </div>
  );
};

export default AnswerEvaluator;
