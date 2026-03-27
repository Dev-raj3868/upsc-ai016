import { useState, useEffect, useCallback } from "react";
import { ClipboardCheck, Clock, ChevronRight, ArrowLeft, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface MockTest {
  id: string;
  title: string;
  questions: Question[];
  time: number; // minutes
}

const MOCK_TESTS: MockTest[] = [
  {
    id: "polity-1",
    title: "Polity & Governance - Set 1",
    time: 15,
    questions: [
      { id: 1, question: "Which Article of the Indian Constitution deals with the abolition of untouchability?", options: ["Article 14", "Article 15", "Article 17", "Article 19"], correct: 2, explanation: "Article 17 abolishes untouchability and forbids its practice in any form." },
      { id: 2, question: "The Panchayati Raj System was constitutionalized through which Amendment?", options: ["71st Amendment", "72nd Amendment", "73rd Amendment", "74th Amendment"], correct: 2, explanation: "The 73rd Constitutional Amendment Act, 1992 gave constitutional status to Panchayati Raj institutions." },
      { id: 3, question: "Who appoints the Chief Election Commissioner of India?", options: ["Prime Minister", "President", "Chief Justice of India", "Parliament"], correct: 1, explanation: "The President of India appoints the Chief Election Commissioner under Article 324." },
      { id: 4, question: "Which Schedule of the Constitution deals with the allocation of seats in the Rajya Sabha?", options: ["Third Schedule", "Fourth Schedule", "Fifth Schedule", "Sixth Schedule"], correct: 1, explanation: "The Fourth Schedule contains provisions for allocation of seats in the Rajya Sabha to states and UTs." },
      { id: 5, question: "The concept of Judicial Review in India is adopted from which country?", options: ["UK", "USA", "Canada", "Australia"], correct: 1, explanation: "Judicial Review was adopted from the Constitution of the USA." },
      { id: 6, question: "Which committee recommended the creation of NITI Aayog?", options: ["Sarkaria Commission", "Punchhi Commission", "Government's own initiative", "Ashok Mehta Committee"], correct: 2, explanation: "NITI Aayog was established on January 1, 2015 through a government resolution replacing the Planning Commission." },
      { id: 7, question: "The 'Right to Education' was made a Fundamental Right under which Article?", options: ["Article 21", "Article 21A", "Article 45", "Article 51A"], correct: 1, explanation: "The 86th Amendment Act, 2002 inserted Article 21A making education a fundamental right for children aged 6-14." },
      { id: 8, question: "Which body conducts elections in India for both Parliament and State Legislatures?", options: ["National Commission", "Election Commission", "Law Commission", "Finance Commission"], correct: 1, explanation: "The Election Commission of India (Article 324) is responsible for conducting elections." },
      { id: 9, question: "What is the minimum age for becoming a member of the Rajya Sabha?", options: ["25 years", "30 years", "35 years", "21 years"], correct: 1, explanation: "A person must be at least 30 years of age to become a member of the Rajya Sabha." },
      { id: 10, question: "The Directive Principles of State Policy are enshrined in which Part of the Constitution?", options: ["Part III", "Part IV", "Part IVA", "Part V"], correct: 1, explanation: "Part IV (Articles 36-51) of the Indian Constitution contains the Directive Principles of State Policy." },
    ],
  },
  {
    id: "economy-1",
    title: "Indian Economy - Set 1",
    time: 15,
    questions: [
      { id: 1, question: "What is the base year for the current GDP calculation in India?", options: ["2004-05", "2011-12", "2015-16", "2017-18"], correct: 1, explanation: "The current base year for GDP calculation is 2011-12 as revised by the CSO." },
      { id: 2, question: "Which institution publishes the Economic Survey of India?", options: ["RBI", "Ministry of Finance", "NITI Aayog", "Ministry of Commerce"], correct: 1, explanation: "The Economic Survey is prepared by the Economic Division of the Ministry of Finance." },
      { id: 3, question: "GST in India is levied under which constitutional amendment?", options: ["100th", "101st", "102nd", "99th"], correct: 1, explanation: "The 101st Constitutional Amendment Act, 2016 introduced GST in India." },
      { id: 4, question: "Which committee recommended the fiscal deficit target of 3% of GDP?", options: ["Kelkar Committee", "FRBM Act Committee", "Rangarajan Committee", "Chakravarthy Committee"], correct: 1, explanation: "The FRBM Act, 2003 targeted fiscal deficit at 3% of GDP based on the committee's recommendations." },
      { id: 5, question: "What is the primary objective of Priority Sector Lending?", options: ["Profit maximization", "Financial inclusion", "Foreign investment", "Inflation control"], correct: 1, explanation: "Priority Sector Lending aims to ensure adequate credit flow to vulnerable sections and sectors of the economy." },
      { id: 6, question: "The Monetary Policy Committee (MPC) has how many members?", options: ["3", "5", "6", "7"], correct: 2, explanation: "The MPC consists of 6 members — 3 from the RBI and 3 external members appointed by the Government." },
      { id: 7, question: "Which index is used to measure industrial production in India?", options: ["WPI", "CPI", "IIP", "BSE Sensex"], correct: 2, explanation: "The Index of Industrial Production (IIP) measures the quantum of industrial production in India." },
      { id: 8, question: "The MUDRA scheme provides loans up to:", options: ["5 lakh", "10 lakh", "15 lakh", "20 lakh"], correct: 1, explanation: "MUDRA (Micro Units Development and Refinance Agency) provides loans up to Rs 10 lakh." },
    ],
  },
];

const MockTests = () => {
  const { user } = useAuth();
  const [activeTest, setActiveTest] = useState<MockTest | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (!activeTest || submitted) return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, activeTest, submitted]);

  const startTest = (test: MockTest) => {
    setActiveTest(test);
    setCurrentQ(0);
    setAnswers({});
    setTimeLeft(test.time * 60);
    setSubmitted(false);
    setShowResult(false);
  };

  const handleSubmit = useCallback(async () => {
    if (!activeTest || !user || submitted) return;
    setSubmitted(true);
    const score = activeTest.questions.reduce((s, q) => s + (answers[q.id] === q.correct ? 1 : 0), 0);
    
    await supabase.from("mock_test_attempts").insert({
      user_id: user.id,
      test_id: activeTest.id,
      test_title: activeTest.title,
      answers: answers,
      score,
      total_questions: activeTest.questions.length,
      time_taken_seconds: activeTest.time * 60 - timeLeft,
      completed: true,
    });

    setShowResult(true);
    toast.success(`Test submitted! Score: ${score}/${activeTest.questions.length}`);
  }, [activeTest, user, answers, timeLeft, submitted]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  if (!activeTest) {
    return (
      <div className="max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <ClipboardCheck className="h-6 w-6 text-primary" /> Mock Tests
          </h1>
          <p className="text-muted-foreground mt-1">Practice tests with detailed analysis</p>
        </div>
        <div className="space-y-4">
          {MOCK_TESTS.map((t) => (
            <div key={t.id} className="rounded-xl border border-border bg-card p-5 shadow-card flex items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-sm">{t.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{t.questions.length} questions · {t.time} min</p>
              </div>
              <Button className="gradient-bg" size="sm" onClick={() => startTest(t)}>
                Start Test <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (showResult) {
    const score = activeTest.questions.reduce((s, q) => s + (answers[q.id] === q.correct ? 1 : 0), 0);
    const percentage = Math.round((score / activeTest.questions.length) * 100);

    return (
      <div className="max-w-4xl space-y-6">
        <Button variant="ghost" onClick={() => setActiveTest(null)}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Tests
        </Button>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card text-center">
          <h2 className="text-xl font-bold mb-2">Test Complete!</h2>
          <div className="gradient-bg rounded-full w-24 h-24 mx-auto flex items-center justify-center mb-4">
            <span className="text-primary-foreground font-bold text-2xl">{percentage}%</span>
          </div>
          <p className="text-muted-foreground">{score} out of {activeTest.questions.length} correct</p>
          <p className="text-sm text-muted-foreground mt-1">Time: {formatTime(activeTest.time * 60 - timeLeft)}</p>
        </div>

        <div className="space-y-4">
          {activeTest.questions.map((q, i) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correct;
            return (
              <div key={q.id} className={`rounded-xl border p-5 shadow-card ${isCorrect ? "border-emerald-200 bg-emerald-50/50" : "border-red-200 bg-red-50/50"}`}>
                <div className="flex items-start gap-2">
                  {isCorrect ? <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5" /> : <XCircle className="h-5 w-5 text-red-500 mt-0.5" />}
                  <div className="flex-1">
                    <p className="font-medium text-sm">Q{i + 1}. {q.question}</p>
                    <div className="mt-2 space-y-1 text-sm">
                      {q.options.map((opt, oi) => (
                        <div key={oi} className={`px-3 py-1.5 rounded ${
                          oi === q.correct ? "bg-emerald-100 text-emerald-700 font-medium" :
                          oi === userAnswer && oi !== q.correct ? "bg-red-100 text-red-700" : "text-muted-foreground"
                        }`}>
                          {String.fromCharCode(65 + oi)}. {opt}
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 bg-muted p-2 rounded">{q.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = activeTest.questions[currentQ];
  const progress = ((currentQ + 1) / activeTest.questions.length) * 100;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-lg">{activeTest.title}</h2>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${timeLeft < 60 ? "border-destructive text-destructive" : "border-border"}`}>
          <Clock className="h-4 w-4" />
          <span className="font-mono text-sm font-semibold">{formatTime(timeLeft)}</span>
        </div>
      </div>

      <Progress value={progress} className="h-2" />
      <p className="text-xs text-muted-foreground">Question {currentQ + 1} of {activeTest.questions.length}</p>

      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-6">
        <p className="font-medium">{q.question}</p>
        <RadioGroup value={answers[q.id]?.toString()} onValueChange={(v) => setAnswers({ ...answers, [q.id]: parseInt(v) })}>
          {q.options.map((opt, i) => (
            <div key={i} className={`flex items-center space-x-3 rounded-lg border p-3 cursor-pointer transition-colors ${answers[q.id] === i ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"}`}>
              <RadioGroupItem value={i.toString()} id={`opt-${i}`} />
              <Label htmlFor={`opt-${i}`} className="flex-1 cursor-pointer">{String.fromCharCode(65 + i)}. {opt}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <div className="flex justify-between">
        <Button variant="outline" disabled={currentQ === 0} onClick={() => setCurrentQ((c) => c - 1)}>Previous</Button>
        {currentQ < activeTest.questions.length - 1 ? (
          <Button className="gradient-bg" onClick={() => setCurrentQ((c) => c + 1)}>Next</Button>
        ) : (
          <Button className="gradient-bg" onClick={handleSubmit}>Submit Test</Button>
        )}
      </div>
    </div>
  );
};

export default MockTests;
