import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, CheckCircle, AlertTriangle, Lightbulb, Target, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";

interface Evaluation {
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  upsc_relevance: string[];
  detailed_feedback: string;
}

const AnswerEvaluator = () => {
  const { user } = useAuth();
  const [answer, setAnswer] = useState("");
  const [question, setQuestion] = useState("");
  const [questionType, setQuestionType] = useState("gs");
  const [wordLimit, setWordLimit] = useState("250");
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!answer.trim() || !user) return;
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("evaluate-answer", {
        body: { questionType, question, answer, wordLimit: parseInt(wordLimit) },
      });
      if (error) throw error;
      if (data.error) throw new Error(data.error);
      setEvaluation(data);
      // Save to DB
      await supabase.from("evaluations").insert({
        user_id: user.id,
        question_type: questionType,
        question: question || null,
        answer,
        word_limit: parseInt(wordLimit),
        score: data.score,
        strengths: data.strengths,
        weaknesses: data.weaknesses,
        suggestions: data.suggestions,
        upsc_relevance: data.upsc_relevance,
        detailed_feedback: data.detailed_feedback,
      });
    } catch (e: any) {
      toast.error(e.message || "Evaluation failed");
    } finally {
      setLoading(false);
    }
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

      {!evaluation ? (
        <div className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-card">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Question Type</Label>
              <Select value={questionType} onValueChange={setQuestionType}>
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
              <Select value={wordLimit} onValueChange={setWordLimit}>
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
            <Textarea placeholder="Paste the question here..." className="min-h-[60px]" value={question} onChange={(e) => setQuestion(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label>Your Answer</Label>
            <Textarea placeholder="Write your answer here..." className="min-h-[200px]" value={answer} onChange={(e) => setAnswer(e.target.value)} />
          </div>

          <Button className="gradient-bg" onClick={handleSubmit} disabled={!answer.trim() || loading}>
            {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Evaluating...</> : <><Sparkles className="h-4 w-4 mr-2" /> Evaluate Answer</>}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Evaluation Result</h2>
              <div className="gradient-bg rounded-full px-4 py-2">
                <span className="text-primary-foreground font-bold text-lg">{evaluation.score}/10</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-border p-4 space-y-2">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500" /> Strengths
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {evaluation.strengths.map((s, i) => <li key={i}>• {s}</li>)}
                </ul>
              </div>

              <div className="rounded-lg border border-border p-4 space-y-2">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" /> Weaknesses
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {evaluation.weaknesses.map((s, i) => <li key={i}>• {s}</li>)}
                </ul>
              </div>

              <div className="rounded-lg border border-border p-4 space-y-2">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-primary" /> Suggestions
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {evaluation.suggestions.map((s, i) => <li key={i}>• {s}</li>)}
                </ul>
              </div>

              <div className="rounded-lg border border-border p-4 space-y-2">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Target className="h-4 w-4 text-accent" /> UPSC Relevance
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {evaluation.upsc_relevance.map((s, i) => <li key={i}>• {s}</li>)}
                </ul>
              </div>
            </div>

            {evaluation.detailed_feedback && (
              <div className="mt-4 rounded-lg border border-border p-4">
                <h3 className="font-semibold text-sm mb-2">Detailed Feedback</h3>
                <div className="text-sm text-muted-foreground prose prose-sm max-w-none">
                  <ReactMarkdown>{evaluation.detailed_feedback}</ReactMarkdown>
                </div>
              </div>
            )}
          </div>

          <Button variant="outline" onClick={() => { setEvaluation(null); setAnswer(""); setQuestion(""); }}>
            Evaluate Another Answer
          </Button>
        </div>
      )}
    </div>
  );
};

export default AnswerEvaluator;
