import { useState, useEffect, useRef, useCallback } from "react";
import { Mic, MicOff, RefreshCw, Send, Star, CheckCircle, AlertTriangle, Lightbulb, MessageSquare, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

interface InterviewQuestion {
  question: string;
  category: string;
  tip: string;
}

interface Evaluation {
  score: number;
  communication: string;
  content_depth: string;
  personality_traits: string[];
  improvement_areas: string[];
  refined_answer: string;
  overall_feedback: string;
}

const categoryColors: Record<string, string> = {
  personality: "bg-primary/10 text-primary",
  current_affairs: "bg-blue-100 text-blue-700",
  ethics: "bg-emerald-100 text-emerald-700",
  opinion: "bg-amber-100 text-amber-700",
  situational: "bg-purple-100 text-purple-700",
};

const TIMER_DURATION = 120; // 2 minutes in seconds

const InterviewPrep = () => {
  const { user } = useAuth();
  const [examStage, setExamStage] = useState("mains");
  const [question, setQuestion] = useState<InterviewQuestion | null>(null);
  const [answer, setAnswer] = useState("");
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [loadingQ, setLoadingQ] = useState(false);
  const [loadingEval, setLoadingEval] = useState(false);

  // Timer state
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const [timerActive, setTimerActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Voice input state
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const [voiceSupported, setVoiceSupported] = useState(false);

  // Timer effect
  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setTimerActive(false);
            if (recognitionRef.current) { recognitionRef.current.stop(); setIsListening(false); }
            toast.warning("⏰ Time's up! Your answer has been auto-submitted.");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => { if (timerRef.current) clearInterval(timerRef.current); };
    }
  }, [timerActive, timeLeft]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setVoiceSupported(!!SpeechRecognition);
  }, []);

  useEffect(() => {
    if (!user) return;
    supabase.from("user_onboarding").select("exam_stage").eq("user_id", user.id).maybeSingle().then(({ data }) => {
      if (data) setExamStage(data.exam_stage);
    });
  }, [user]);

  const toggleVoice = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Voice input not supported in this browser");
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-IN";

    let finalTranscript = answer;

    recognition.onresult = (event: any) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += (finalTranscript ? " " : "") + transcript;
        } else {
          interim = transcript;
        }
      }
      setAnswer(finalTranscript + (interim ? " " + interim : ""));
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      if (event.error !== "no-speech") {
        toast.error("Voice input error: " + event.error);
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
    toast.success("🎙️ Listening... Speak your answer");
  }, [isListening, answer]);

  // Stop listening on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, []);

  const generateQuestion = async () => {
    setLoadingQ(true);
    setEvaluation(null);
    setAnswer("");
    setTimeLeft(TIMER_DURATION);
    setTimerActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (recognitionRef.current) { recognitionRef.current.stop(); setIsListening(false); }
    try {
      const { data, error } = await supabase.functions.invoke("interview-prep", {
        body: { mode: "generate_question", examStage },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setQuestion(data.result);
      setTimeLeft(TIMER_DURATION);
      setTimerActive(true);
    } catch (e: any) {
      toast.error(e.message || "Failed to generate question");
    } finally {
      setLoadingQ(false);
    }
  };

  const evaluateAnswer = async () => {
    if (!answer.trim() || !question) {
      toast.error("Please write your answer first");
      return;
    }
    if (recognitionRef.current) { recognitionRef.current.stop(); setIsListening(false); }
    setTimerActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setLoadingEval(true);
    try {
      const { data, error } = await supabase.functions.invoke("interview-prep", {
        body: { mode: "evaluate_answer", question: question.question, answer },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setEvaluation(data.result);

      // Save session to database
      if (user && data.result) {
        await supabase.from("interview_sessions").insert({
          user_id: user.id,
          question: question.question,
          category: question.category,
          answer,
          score: data.result.score,
          feedback: data.result as any,
        });
      }
    } catch (e: any) {
      toast.error(e.message || "Failed to evaluate answer");
    } finally {
      setLoadingEval(false);
    }
  };

  const scoreColor = (score: number) => {
    if (score >= 8) return "text-emerald-600";
    if (score >= 5) return "text-amber-600";
    return "text-red-500";
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Mic className="h-6 w-6 text-primary" />
            Interview Prep AI
          </h1>
          <p className="text-muted-foreground mt-1">Mock UPSC personality test with AI evaluation & voice input</p>
        </div>
        <Button className="gradient-bg" onClick={generateQuestion} disabled={loadingQ}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loadingQ ? "animate-spin" : ""}`} />
          {question ? "Next Question" : "Start Interview"}
        </Button>
      </div>

      {loadingQ && (
        <div className="space-y-3">
          <Skeleton className="h-24 w-full rounded-xl" />
        </div>
      )}

      {!loadingQ && question && (
        <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4 animate-fade-in">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="h-4 w-4 text-primary" />
                <span className="text-xs font-medium text-muted-foreground uppercase">Interview Question</span>
                <Badge variant="secondary" className={categoryColors[question.category] || ""}>
                  {question.category.replace("_", " ")}
                </Badge>
              </div>
              <p className="text-lg font-semibold">{question.question}</p>
            </div>
          </div>
          <div className="flex items-start gap-2 bg-accent/10 rounded-lg p-3">
            <Lightbulb className="h-4 w-4 text-accent mt-0.5 shrink-0" />
            <p className="text-sm text-muted-foreground">{question.tip}</p>
          </div>
        </div>
      )}

      {question && !loadingQ && (
        <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm flex items-center gap-2">
              <Send className="h-4 w-4" /> Your Answer
            </h3>
            <div className={`text-lg font-mono font-bold ${timeLeft <= 30 ? "text-destructive animate-pulse" : timeLeft <= 60 ? "text-amber-500" : "text-muted-foreground"}`}>
              ⏱ {formatTime(timeLeft)}
            </div>
          </div>
          <div className="flex items-center justify-between">
            {voiceSupported && (
              <Button
                variant={isListening ? "destructive" : "outline"}
                size="sm"
                onClick={toggleVoice}
                className={isListening ? "animate-pulse" : ""}
              >
                {isListening ? (
                  <>
                    <MicOff className="h-4 w-4 mr-1.5" /> Stop Recording
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4 mr-1.5" /> Voice Input
                  </>
                )}
              </Button>
            )}
          </div>

          {isListening && (
            <div className="flex items-center gap-3 bg-destructive/10 rounded-lg p-3 border border-destructive/20">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-1 bg-destructive rounded-full animate-pulse"
                    style={{
                      height: `${12 + Math.random() * 16}px`,
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </div>
              <span className="text-sm text-destructive font-medium">🎙️ Listening... speak naturally</span>
            </div>
          )}

          <Textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={voiceSupported ? "Type or use voice input to answer as you would in an interview..." : "Type your answer here as you would speak in an interview..."}
            rows={6}
            className="resize-none"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{answer.split(/\s+/).filter(Boolean).length} words</span>
            <Button onClick={evaluateAnswer} disabled={loadingEval || !answer.trim()}>
              {loadingEval ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Star className="h-4 w-4 mr-2" />}
              Evaluate
            </Button>
          </div>
        </div>
      )}

      {loadingEval && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      )}

      {evaluation && !loadingEval && (
        <div className="space-y-4 animate-fade-in">
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" /> Evaluation Result
              </h3>
              <div className={`text-3xl font-bold ${scoreColor(evaluation.score)}`}>
                {evaluation.score}/10
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{evaluation.overall_feedback}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-blue-500" /> Communication
              </h4>
              <p className="text-sm text-muted-foreground">{evaluation.communication}</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-amber-500" /> Content Depth
              </h4>
              <p className="text-sm text-muted-foreground">{evaluation.content_depth}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500" /> Personality Traits
              </h4>
              <div className="flex flex-wrap gap-2">
                {evaluation.personality_traits.map((trait, i) => (
                  <Badge key={i} variant="secondary" className="bg-emerald-50 text-emerald-700">{trait}</Badge>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-500" /> Areas to Improve
              </h4>
              <ul className="space-y-1">
                {evaluation.improvement_areas.map((area, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-red-400 font-bold">•</span> {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 shadow-card space-y-3">
            <h4 className="font-semibold text-sm flex items-center gap-2">
              <Star className="h-4 w-4 text-primary" /> Refined Model Answer
            </h4>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{evaluation.refined_answer}</p>
          </div>
        </div>
      )}

      {!question && !loadingQ && (
        <div className="rounded-xl border border-dashed border-border bg-muted/30 p-12 text-center">
          <Mic className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Click "Start Interview" to begin your mock personality test</p>
          <p className="text-xs text-muted-foreground mt-2">AI will generate questions, evaluate your answers, and provide refined responses</p>
          {voiceSupported && (
            <p className="text-xs text-primary mt-2">🎙️ Voice input available — answer like a real interview!</p>
          )}
        </div>
      )}
    </div>
  );
};

export default InterviewPrep;
