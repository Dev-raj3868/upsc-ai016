import { useState, useRef } from "react";
import { Upload, FileText, Brain, Lightbulb, BookOpen, Clock, HelpCircle, CheckCircle, AlertTriangle, RefreshCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Analysis {
  summary: string;
  key_concepts: { concept: string; explanation: string }[];
  pedagogy_techniques: { technique: string; how_to_apply: string }[];
  mnemonics: { topic: string; mnemonic: string }[];
  study_plan: { day1: string; day3: string; day7: string; day14: string; day30: string };
  practice_questions: { question: string; answer: string; type: string }[];
  upsc_relevance: string;
  difficulty_level: string;
}

interface QuizFeedback {
  score_analysis: string;
  weak_areas: string[];
  strong_areas: string[];
  recommendations: string[];
  consistency_tips: string[];
  growth_plan: string;
}

const SmartStudy = () => {
  const [content, setContent] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<QuizFeedback | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [showAnswers, setShowAnswers] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type === "application/pdf") {
      toast.info("Reading PDF... extracting text content");
      const text = await file.text();
      setContent(text.slice(0, 8000));
      toast.success("PDF content loaded!");
    } else if (file.type.startsWith("image/")) {
      toast.info("Image uploaded! Please also paste/type the key content from this image for best results.");
      const reader = new FileReader();
      reader.onload = () => {
        setContent(`[Image uploaded: ${file.name}]\n\nPlease describe or paste the key content from this image below:\n`);
      };
      reader.readAsDataURL(file);
    } else {
      const text = await file.text();
      setContent(text.slice(0, 8000));
      toast.success("File content loaded!");
    }
  };

  const analyzeContent = async () => {
    if (!content.trim()) {
      toast.error("Please add study material first");
      return;
    }
    setLoading(true);
    setAnalysis(null);
    setQuizFeedback(null);
    setQuizAnswers({});
    setShowAnswers(false);
    try {
      const { data, error } = await supabase.functions.invoke("smart-study", {
        body: { content, mode: "analyze" },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setAnalysis(data.result);
      toast.success("Analysis complete! 🎯");
    } catch (e: any) {
      toast.error(e.message || "Failed to analyze content");
    } finally {
      setLoading(false);
    }
  };

  const getQuizFeedback = async () => {
    if (!analysis) return;
    setLoadingQuiz(true);
    const quizData = analysis.practice_questions.map((q, i) => ({
      question: q.question,
      correct_answer: q.answer,
      user_answer: quizAnswers[i] || "(not answered)",
    }));
    try {
      const { data, error } = await supabase.functions.invoke("smart-study", {
        body: { content: JSON.stringify({ quiz_results: quizData, original_content: content.slice(0, 2000) }), mode: "quiz_feedback" },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setQuizFeedback(data.result);
    } catch (e: any) {
      toast.error(e.message || "Failed to get quiz feedback");
    } finally {
      setLoadingQuiz(false);
    }
  };

  const difficultyColor: Record<string, string> = {
    beginner: "bg-emerald-100 text-emerald-700",
    intermediate: "bg-amber-100 text-amber-700",
    advanced: "bg-red-100 text-red-700",
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Brain className="h-6 w-6 text-primary" />
          Smart Study AI
        </h1>
        <p className="text-muted-foreground mt-1">Upload study material → Get learning strategies, mnemonics & practice quiz</p>
      </div>

      {/* Upload section */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-2" /> Upload PDF / Image
          </Button>
          <input ref={fileInputRef} type="file" accept=".pdf,.txt,.md,image/*" className="hidden" onChange={handleFileUpload} />
          <span className="text-xs text-muted-foreground">or paste content below</span>
        </div>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste your chapter content, notes, or study material here..."
          rows={6}
          className="resize-none"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{content.length} / 8000 characters</span>
          <Button className="gradient-bg" onClick={analyzeContent} disabled={loading || !content.trim()}>
            {loading ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
            Analyze & Create Strategy
          </Button>
        </div>
      </div>

      {loading && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-20 w-full rounded-xl" />)}
        </div>
      )}

      {analysis && !loading && (
        <div className="space-y-5 animate-fade-in">
          {/* Summary */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /> Summary</h3>
              <div className="flex gap-2">
                <Badge variant="secondary" className={difficultyColor[analysis.difficulty_level] || ""}>{analysis.difficulty_level}</Badge>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{analysis.summary}</p>
            <p className="text-xs text-primary mt-2 font-medium">📚 {analysis.upsc_relevance}</p>
          </div>

          {/* Key Concepts */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><BookOpen className="h-4 w-4 text-blue-500" /> Key Concepts</h3>
            <div className="space-y-3">
              {analysis.key_concepts.map((kc, i) => (
                <div key={i} className="bg-accent/10 rounded-lg p-3">
                  <p className="font-medium text-sm">{kc.concept}</p>
                  <p className="text-xs text-muted-foreground mt-1">{kc.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pedagogy Techniques */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><Lightbulb className="h-4 w-4 text-amber-500" /> Learning Techniques</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {analysis.pedagogy_techniques.map((pt, i) => (
                <div key={i} className="border border-border rounded-lg p-3">
                  <p className="font-medium text-sm text-primary">{pt.technique}</p>
                  <p className="text-xs text-muted-foreground mt-1">{pt.how_to_apply}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mnemonics */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 shadow-card">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><Brain className="h-4 w-4 text-primary" /> Memory Tricks & Mnemonics</h3>
            <div className="space-y-2">
              {analysis.mnemonics.map((m, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-primary font-bold">💡</span>
                  <div>
                    <span className="font-medium text-sm">{m.topic}: </span>
                    <span className="text-sm text-muted-foreground">{m.mnemonic}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spaced Repetition Schedule */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-semibold flex items-center gap-2 mb-3"><Clock className="h-4 w-4 text-emerald-500" /> Spaced Repetition Schedule</h3>
            <div className="grid grid-cols-5 gap-2">
              {Object.entries(analysis.study_plan).map(([day, task]) => (
                <div key={day} className="text-center border border-border rounded-lg p-3">
                  <p className="text-xs font-bold text-primary uppercase">{day.replace("day", "Day ")}</p>
                  <p className="text-xs text-muted-foreground mt-1">{task}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Practice Quiz */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
            <h3 className="font-semibold flex items-center gap-2"><HelpCircle className="h-4 w-4 text-purple-500" /> Practice Quiz</h3>
            {analysis.practice_questions.map((q, i) => (
              <div key={i} className="border border-border rounded-lg p-4 space-y-2">
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium">Q{i + 1}. {q.question}</p>
                  <Badge variant="outline" className="text-xs shrink-0 ml-2">{q.type}</Badge>
                </div>
                <Textarea
                  placeholder="Your answer..."
                  rows={2}
                  className="resize-none text-sm"
                  value={quizAnswers[i] || ""}
                  onChange={(e) => setQuizAnswers((prev) => ({ ...prev, [i]: e.target.value }))}
                />
                {showAnswers && (
                  <div className="bg-emerald-50 rounded-lg p-3 text-sm">
                    <span className="font-medium text-emerald-700">Answer: </span>
                    <span className="text-emerald-600">{q.answer}</span>
                  </div>
                )}
              </div>
            ))}
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setShowAnswers(!showAnswers)}>
                {showAnswers ? "Hide Answers" : "Show Answers"}
              </Button>
              <Button onClick={getQuizFeedback} disabled={loadingQuiz}>
                {loadingQuiz ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Get AI Feedback & Growth Plan
              </Button>
            </div>
          </div>

          {/* Quiz Feedback */}
          {loadingQuiz && <Skeleton className="h-32 w-full rounded-xl" />}
          {quizFeedback && !loadingQuiz && (
            <div className="space-y-4 animate-fade-in">
              <div className="rounded-xl border border-border bg-card p-6 shadow-card">
                <h3 className="font-semibold flex items-center gap-2 mb-3"><CheckCircle className="h-4 w-4 text-emerald-500" /> Quiz Analysis</h3>
                <p className="text-sm text-muted-foreground">{quizFeedback.score_analysis}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                  <h4 className="font-semibold text-sm flex items-center gap-2"><CheckCircle className="h-4 w-4 text-emerald-500" /> Strong Areas</h4>
                  {quizFeedback.strong_areas.map((a, i) => <p key={i} className="text-sm text-muted-foreground">✅ {a}</p>)}
                </div>
                <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                  <h4 className="font-semibold text-sm flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-red-500" /> Weak Areas</h4>
                  {quizFeedback.weak_areas.map((a, i) => <p key={i} className="text-sm text-muted-foreground">⚠️ {a}</p>)}
                </div>
              </div>
              <div className="rounded-xl border border-border bg-card p-6 shadow-card">
                <h4 className="font-semibold text-sm mb-2">📈 Recommendations</h4>
                <ul className="space-y-1">
                  {quizFeedback.recommendations.map((r, i) => <li key={i} className="text-sm text-muted-foreground">• {r}</li>)}
                </ul>
              </div>
              <div className="rounded-xl border border-border bg-card p-6 shadow-card">
                <h4 className="font-semibold text-sm mb-2">🔄 Consistency Tips</h4>
                <ul className="space-y-1">
                  {quizFeedback.consistency_tips.map((t, i) => <li key={i} className="text-sm text-muted-foreground">• {t}</li>)}
                </ul>
              </div>
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 shadow-card">
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> 2-Week Growth Plan</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{quizFeedback.growth_plan}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {!analysis && !loading && (
        <div className="rounded-xl border border-dashed border-border bg-muted/30 p-12 text-center">
          <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Upload a PDF, image, or paste your study material</p>
          <p className="text-xs text-muted-foreground mt-2">AI will analyze it and create personalized learning strategies, mnemonics, and practice quizzes</p>
        </div>
      )}
    </div>
  );
};

export default SmartStudy;
