import { useState, useRef, useEffect, useMemo } from "react";
import { Upload, FileText, Brain, Lightbulb, BookOpen, Clock, HelpCircle, CheckCircle, AlertTriangle, RefreshCw, Sparkles, History, Save, Trash2, Tag, Pencil, Play, ScanText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import * as pdfjsLib from "pdfjs-dist";
// @ts-ignore - vite worker import
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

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

interface SavedAnalysis {
  id: string;
  title: string;
  difficulty_level: string | null;
  created_at: string;
  analysis: any;
  quiz_feedback: any;
  content_preview: string | null;
  tags: string[];
  quiz_progress: Record<string, string>;
  quiz_completed: boolean;
}

const SmartStudy = () => {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<QuizFeedback | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [ocrRunning, setOcrRunning] = useState(false);
  const [ocrStatus, setOcrStatus] = useState<string>("");
  const [ocrFailed, setOcrFailed] = useState(false);
  const [lastOcrImages, setLastOcrImages] = useState<string[] | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [showAnswers, setShowAnswers] = useState(false);
  const [savedAnalyses, setSavedAnalyses] = useState<SavedAnalysis[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [tagFilter, setTagFilter] = useState<string>("");
  const [editing, setEditing] = useState<SavedAnalysis | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTags, setEditTags] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadHistory = async () => {
    if (!user) return;
    const { data } = await supabase
      .from("smart_study_analyses")
      .select("id, title, difficulty_level, created_at, analysis, quiz_feedback, content_preview, tags, quiz_progress, quiz_completed")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    setSavedAnalyses((data as SavedAnalysis[]) || []);
  };

  useEffect(() => {
    loadHistory();
  }, [user]);

  // Persist quiz progress as user types (debounced)
  useEffect(() => {
    if (!currentId) return;
    const t = setTimeout(() => {
      const progress: Record<string, string> = {};
      Object.entries(quizAnswers).forEach(([k, v]) => { if (v) progress[k] = v; });
      supabase.from("smart_study_analyses").update({ quiz_progress: progress } as any).eq("id", currentId);
    }, 800);
    return () => clearTimeout(t);
  }, [quizAnswers, currentId]);

  const allTags = useMemo(() => {
    const s = new Set<string>();
    savedAnalyses.forEach((a) => (a.tags || []).forEach((t) => s.add(t)));
    return Array.from(s).sort();
  }, [savedAnalyses]);

  const filteredHistory = useMemo(() => {
    if (!tagFilter) return savedAnalyses;
    return savedAnalyses.filter((a) => (a.tags || []).includes(tagFilter));
  }, [savedAnalyses, tagFilter]);

  // Render PDF page → PNG data URL for OCR
  const pageToImage = async (page: any): Promise<string> => {
    const viewport = page.getViewport({ scale: 1.6 });
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: ctx, viewport }).promise;
    return canvas.toDataURL("image/png");
  };

  const runOcr = async (images: string[]) => {
    setOcrRunning(true);
    setOcrFailed(false);
    setLastOcrImages(images);
    setOcrStatus(`Sending ${images.length} page(s) to AI vision model...`);
    try {
      setOcrStatus("AI is reading your pages...");
      const { data, error } = await supabase.functions.invoke("ocr-extract", { body: { images } });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      const text = (data?.text || "").trim().slice(0, 8000);
      if (text.length < 30) {
        setOcrFailed(true);
        setOcrStatus("OCR returned almost no text");
        toast.error("OCR could not read this document. Try a clearer scan or higher-resolution image.");
      } else {
        setContent(text);
        setOcrStatus(`Extracted ${text.length} characters from ${images.length} page(s)`);
        toast.success(`OCR extracted ${text.length} characters`);
      }
    } catch (e: any) {
      console.error("OCR error:", e);
      setOcrFailed(true);
      setOcrStatus(e.message || "OCR failed");
      toast.error(e.message || "OCR failed. You can retry or upload a clearer image.");
    } finally {
      setOcrRunning(false);
    }
  };

  const retryOcr = () => {
    if (lastOcrImages && lastOcrImages.length > 0) {
      runOcr(lastOcrImages);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setOcrFailed(false);
    setOcrStatus("");
    setLastOcrImages(null);
    setParsing(true);

    try {
      if (file.type === "application/pdf") {
        toast.info("Extracting text from PDF...");
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = "";
        const maxPages = Math.min(pdf.numPages, 30);
        for (let i = 1; i <= maxPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map((it: any) => it.str).join(" ");
          fullText += pageText + "\n\n";
          if (fullText.length > 8000) break;
        }
        const cleaned = fullText.trim().slice(0, 8000);
        if (cleaned.length < 50) {
          toast.warning("PDF appears scanned. Falling back to AI OCR...");
          const ocrPages = Math.min(pdf.numPages, 6);
          const images: string[] = [];
          for (let i = 1; i <= ocrPages; i++) {
            const page = await pdf.getPage(i);
            images.push(await pageToImage(page));
          }
          setParsing(false);
          await runOcr(images);
          return;
        } else {
          setContent(cleaned);
          toast.success(`PDF parsed: ${cleaned.length} characters from ${maxPages} page(s)`);
        }
      } else if (file.type.startsWith("image/")) {
        // Convert image → data URL, then OCR
        const reader = new FileReader();
        const dataUrl: string = await new Promise((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        setParsing(false);
        await runOcr([dataUrl]);
        return;
      } else {
        const text = await file.text();
        setContent(text.slice(0, 8000));
        toast.success("File loaded!");
      }
    } catch (err: any) {
      console.error("File parse error:", err);
      toast.error("Failed to parse file. Try pasting content manually.");
    } finally {
      setParsing(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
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
    setCurrentId(null);
    try {
      const { data, error } = await supabase.functions.invoke("smart-study", {
        body: { content, mode: "analyze" },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setAnalysis(data.result);
      toast.success("Analysis complete! 🎯");
      if (user && data.result) {
        const title = data.result.summary?.split(".")[0]?.slice(0, 80) || "Untitled Analysis";
        const { data: saved } = await supabase
          .from("smart_study_analyses")
          .insert({
            user_id: user.id,
            title,
            content_preview: content.slice(0, 300),
            analysis: data.result,
            difficulty_level: data.result.difficulty_level,
          })
          .select("id")
          .single();
        if (saved) setCurrentId(saved.id);
        loadHistory();
      }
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
      if (currentId && data.result) {
        await supabase
          .from("smart_study_analyses")
          .update({ quiz_feedback: data.result, quiz_completed: true } as any)
          .eq("id", currentId);
        loadHistory();
      }
    } catch (e: any) {
      toast.error(e.message || "Failed to get quiz feedback");
    } finally {
      setLoadingQuiz(false);
    }
  };

  const loadAnalysis = (a: SavedAnalysis, scrollToQuiz = false) => {
    setAnalysis(a.analysis);
    setQuizFeedback(a.quiz_feedback || null);
    setContent(a.content_preview || "");
    setCurrentId(a.id);
    // Restore in-progress answers
    const restored: Record<number, string> = {};
    Object.entries(a.quiz_progress || {}).forEach(([k, v]) => { restored[Number(k)] = v as string; });
    setQuizAnswers(restored);
    setShowAnswers(false);
    setShowHistory(false);
    toast.success(scrollToQuiz ? "Resumed your quiz" : "Loaded past analysis");
    if (scrollToQuiz) {
      setTimeout(() => {
        document.getElementById("practice-quiz")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    }
  };

  const deleteAnalysis = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await supabase.from("smart_study_analyses").delete().eq("id", id);
    if (currentId === id) {
      setAnalysis(null);
      setQuizFeedback(null);
      setCurrentId(null);
    }
    loadHistory();
    toast.success("Deleted");
  };

  const openEdit = (a: SavedAnalysis, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditing(a);
    setEditTitle(a.title);
    setEditTags((a.tags || []).join(", "));
  };

  const saveEdit = async () => {
    if (!editing) return;
    const tags = editTags.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 8);
    const { error } = await supabase
      .from("smart_study_analyses")
      .update({ title: editTitle.trim() || "Untitled Analysis", tags } as any)
      .eq("id", editing.id);
    if (error) {
      toast.error("Failed to save");
    } else {
      toast.success("Updated");
      setEditing(null);
      loadHistory();
    }
  };

  const isQuizInProgress = (a: SavedAnalysis) => {
    const hasAnswers = a.quiz_progress && Object.keys(a.quiz_progress).length > 0;
    return hasAnswers && !a.quiz_completed;
  };

  const difficultyColor: Record<string, string> = {
    beginner: "bg-emerald-100 text-emerald-700",
    intermediate: "bg-amber-100 text-amber-700",
    advanced: "bg-red-100 text-red-700",
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            Smart Study AI
          </h1>
          <p className="text-muted-foreground mt-1">Upload study material → Get learning strategies, mnemonics & practice quiz</p>
        </div>
        <Button variant="outline" onClick={() => setShowHistory(!showHistory)}>
          <History className="h-4 w-4 mr-2" /> History ({savedAnalyses.length})
        </Button>
      </div>

      {showHistory && (
        <div className="rounded-xl border border-border bg-card p-4 shadow-card space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">Past Analyses</h3>
            {tagFilter && (
              <Button variant="ghost" size="sm" onClick={() => setTagFilter("")} className="h-7 text-xs">
                <X className="h-3 w-3 mr-1" /> Clear filter
              </Button>
            )}
          </div>

          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {allTags.map((t) => (
                <button
                  key={t}
                  onClick={() => setTagFilter(tagFilter === t ? "" : t)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition ${tagFilter === t ? "bg-primary text-primary-foreground border-primary" : "bg-muted/50 border-border hover:bg-muted"}`}
                >
                  <Tag className="inline h-3 w-3 mr-1" />{t}
                </button>
              ))}
            </div>
          )}

          {filteredHistory.length === 0 ? (
            <p className="text-sm text-muted-foreground">{tagFilter ? `No analyses tagged "${tagFilter}"` : "No saved analyses yet."}</p>
          ) : (
            filteredHistory.map((a) => {
              const inProgress = isQuizInProgress(a);
              return (
                <div
                  key={a.id}
                  onClick={() => loadAnalysis(a)}
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer hover:bg-muted/50 border ${currentId === a.id ? "border-primary bg-primary/5" : "border-border"}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{a.title}</p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      {a.difficulty_level && <Badge variant="secondary" className={`text-xs ${difficultyColor[a.difficulty_level] || ""}`}>{a.difficulty_level}</Badge>}
                      {(a.tags || []).map((t) => (
                        <Badge key={t} variant="outline" className="text-xs"><Tag className="h-2.5 w-2.5 mr-1" />{t}</Badge>
                      ))}
                      {inProgress && <Badge className="text-xs bg-amber-100 text-amber-800 hover:bg-amber-100">Quiz in progress</Badge>}
                      {a.quiz_completed && <Badge className="text-xs bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Quiz done</Badge>}
                      <span className="text-xs text-muted-foreground">{new Date(a.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {inProgress && (
                      <Button
                        size="sm"
                        variant="default"
                        onClick={(e) => { e.stopPropagation(); loadAnalysis(a, true); }}
                        className="h-8"
                      >
                        <Play className="h-3.5 w-3.5 mr-1" /> Resume
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" onClick={(e) => openEdit(a, e)} aria-label="Edit">
                      <Pencil className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={(e) => deleteAnalysis(a.id, e)} aria-label="Delete">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Edit dialog */}
      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename & Tag Analysis</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium">Title</label>
              <Input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="e.g. Polity – Fundamental Rights" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium">Tags (comma-separated)</label>
              <Input value={editTags} onChange={(e) => setEditTags(e.target.value)} placeholder="e.g. Polity, History, GS2" />
              <p className="text-xs text-muted-foreground">Up to 8 tags · used to filter your history</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={saveEdit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload section */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <Button variant="outline" onClick={() => fileInputRef.current?.click()} disabled={parsing || ocrRunning}>
            {parsing ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
            {parsing ? "Parsing..." : "Upload PDF / Image"}
          </Button>
          {ocrRunning && (
            <span className="text-xs text-primary flex items-center gap-1.5">
              <ScanText className="h-3.5 w-3.5 animate-pulse" /> {ocrStatus || "AI OCR running..."}
            </span>
          )}
          <input ref={fileInputRef} type="file" accept=".pdf,.txt,.md,image/*" className="hidden" onChange={handleFileUpload} />
          <span className="text-xs text-muted-foreground">Scanned PDFs auto-fall back to AI OCR</span>
        </div>

        {/* OCR status / failure banner */}
        {ocrFailed && !ocrRunning && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-destructive">OCR couldn't read the document</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {ocrStatus || "The text extraction failed."} Try uploading a clearer, higher-resolution scan or a sharper photo. Avoid blurry, skewed, or low-light images.
              </p>
              <div className="flex gap-2 mt-2">
                {lastOcrImages && (
                  <Button size="sm" variant="outline" onClick={retryOcr}>
                    <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Retry OCR
                  </Button>
                )}
                <Button size="sm" variant="ghost" onClick={() => fileInputRef.current?.click()}>
                  <Upload className="h-3.5 w-3.5 mr-1.5" /> Upload clearer image
                </Button>
              </div>
            </div>
          </div>
        )}
        {!ocrFailed && ocrStatus && !ocrRunning && (
          <p className="text-xs text-emerald-600 flex items-center gap-1.5">
            <CheckCircle className="h-3.5 w-3.5" /> {ocrStatus}
          </p>
        )}
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste your chapter content, notes, or study material here..."
          rows={6}
          className="resize-none"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{content.length} / 8000 characters</span>
          <Button className="gradient-bg" onClick={analyzeContent} disabled={loading || ocrRunning || !content.trim()}>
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
          {currentId && (
            <div className="text-xs text-emerald-600 flex items-center gap-1.5">
              <Save className="h-3.5 w-3.5" /> Saved to history
            </div>
          )}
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
          <div id="practice-quiz" className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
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
          <p className="text-xs text-muted-foreground mt-2">AI will analyze it and create personalized learning strategies, mnemonics, and practice quizzes. Scanned/image PDFs auto-fall back to AI OCR.</p>
        </div>
      )}
    </div>
  );
};

export default SmartStudy;
