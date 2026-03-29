import { useState, useEffect, useCallback } from "react";
import { ClipboardCheck, Clock, ChevronRight, ArrowLeft, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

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
  subject: string;
  questions: Question[];
  time: number;
}

const MOCK_TESTS: MockTest[] = [
  {
    id: "polity-1",
    title: "Polity & Governance - Set 1",
    subject: "Polity",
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
    subject: "Economy",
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
  {
    id: "history-1",
    title: "Indian History - Set 1",
    subject: "History",
    time: 15,
    questions: [
      { id: 1, question: "The Indus Valley Civilization was primarily an:", options: ["Rural civilization", "Urban civilization", "Nomadic civilization", "Forest civilization"], correct: 1, explanation: "The Indus Valley Civilization was primarily urban, with well-planned cities like Mohenjo-daro and Harappa featuring drainage systems and grid layouts." },
      { id: 2, question: "Who founded the 'Servants of India Society' in 1905?", options: ["Bal Gangadhar Tilak", "Gopal Krishna Gokhale", "Dadabhai Naoroji", "Lala Lajpat Rai"], correct: 1, explanation: "Gopal Krishna Gokhale founded the Servants of India Society in 1905 to promote Indian welfare through constitutional means." },
      { id: 3, question: "The Battle of Plassey was fought in which year?", options: ["1757", "1764", "1857", "1947"], correct: 0, explanation: "The Battle of Plassey (1757) between Siraj ud-Daulah and Robert Clive laid the foundation of British rule in India." },
      { id: 4, question: "Which Mughal emperor is credited with the 'Sulh-i-Kul' policy?", options: ["Babur", "Humayun", "Akbar", "Aurangzeb"], correct: 2, explanation: "Akbar promoted 'Sulh-i-Kul' (universal peace/tolerance), a policy of religious harmony that became a cornerstone of his administration." },
      { id: 5, question: "The Rowlatt Act was passed in which year?", options: ["1909", "1919", "1929", "1935"], correct: 1, explanation: "The Rowlatt Act (1919) allowed detention without trial, leading to widespread protests including the Jallianwala Bagh massacre." },
      { id: 6, question: "Who was the first Governor-General of independent India?", options: ["Lord Mountbatten", "C. Rajagopalachari", "Jawaharlal Nehru", "Rajendra Prasad"], correct: 0, explanation: "Lord Mountbatten was the first Governor-General of independent India (1947-48), followed by C. Rajagopalachari." },
      { id: 7, question: "The Dandi March was associated with which movement?", options: ["Non-Cooperation Movement", "Civil Disobedience Movement", "Quit India Movement", "Swadeshi Movement"], correct: 1, explanation: "The Dandi March (1930) marked the beginning of the Civil Disobedience Movement against the British salt tax." },
      { id: 8, question: "Which ancient Indian text is considered the earliest treatise on statecraft?", options: ["Manusmriti", "Arthashastra", "Ramayana", "Indica"], correct: 1, explanation: "Kautilya's Arthashastra is considered the earliest Indian treatise on statecraft, economic policy, and military strategy." },
      { id: 9, question: "The Cabinet Mission Plan was proposed in:", options: ["1942", "1944", "1946", "1947"], correct: 2, explanation: "The Cabinet Mission (1946) proposed a three-tier federal structure and laid the groundwork for the Constituent Assembly." },
      { id: 10, question: "Who presided over the first session of the Indian National Congress?", options: ["A.O. Hume", "W.C. Bonnerjee", "Dadabhai Naoroji", "Surendranath Banerjee"], correct: 1, explanation: "W.C. Bonnerjee presided over the first session of the INC held in Bombay in December 1885." },
    ],
  },
  {
    id: "geography-1",
    title: "Indian & World Geography - Set 1",
    subject: "Geography",
    time: 15,
    questions: [
      { id: 1, question: "The Western Ghats are classified as a UNESCO World Heritage Site primarily for their:", options: ["Archaeological significance", "Biodiversity", "Geological formations", "Cultural heritage"], correct: 1, explanation: "The Western Ghats were declared a UNESCO World Heritage Site in 2012 for their outstanding biodiversity and endemic species." },
      { id: 2, question: "Which Indian river is known as the 'Sorrow of Bihar'?", options: ["Ganga", "Kosi", "Son", "Gandak"], correct: 1, explanation: "The Kosi River is called the 'Sorrow of Bihar' due to its frequent course changes and devastating floods." },
      { id: 3, question: "The 'Roaring Forties' refers to strong westerly winds found in which latitude range?", options: ["30°-40° N", "40°-50° S", "50°-60° S", "30°-40° S"], correct: 1, explanation: "Roaring Forties are strong westerly winds found between 40°-50° South latitude, known for rough seas." },
      { id: 4, question: "Which soil type is most suitable for cotton cultivation in India?", options: ["Alluvial soil", "Black soil (Regur)", "Laterite soil", "Red soil"], correct: 1, explanation: "Black soil (Regur) is ideal for cotton due to its high moisture-retaining capacity and is found mainly in the Deccan Plateau." },
      { id: 5, question: "The Siachen Glacier is located in which mountain range?", options: ["Himalayas", "Karakoram", "Hindu Kush", "Pamir"], correct: 1, explanation: "The Siachen Glacier, the world's highest battlefield, is located in the eastern Karakoram range." },
      { id: 6, question: "Which ocean current is responsible for the warm and wet climate of the western coast of Europe?", options: ["Labrador Current", "Gulf Stream", "Canary Current", "Benguela Current"], correct: 1, explanation: "The Gulf Stream (and its extension, the North Atlantic Drift) brings warm water to western Europe, moderating its climate." },
      { id: 7, question: "The Chilika Lake is located in which Indian state?", options: ["Andhra Pradesh", "Odisha", "Tamil Nadu", "Kerala"], correct: 1, explanation: "Chilika Lake, Asia's largest brackish water lagoon, is located in Odisha and is a Ramsar wetland site." },
      { id: 8, question: "Earthquake waves that can travel through both solids and liquids are:", options: ["P-waves", "S-waves", "L-waves", "Rayleigh waves"], correct: 0, explanation: "Primary (P) waves are compressional waves that can travel through solids, liquids, and gases, making them the fastest seismic waves." },
      { id: 9, question: "The Tropic of Cancer does NOT pass through which Indian state?", options: ["Rajasthan", "Madhya Pradesh", "Bihar", "Jharkhand"], correct: 2, explanation: "The Tropic of Cancer passes through 8 Indian states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram. It does not pass through Bihar." },
      { id: 10, question: "Which type of rainfall is caused by the heating of the Earth's surface?", options: ["Orographic rainfall", "Convectional rainfall", "Cyclonic rainfall", "Frontal rainfall"], correct: 1, explanation: "Convectional rainfall occurs due to intense surface heating causing air to rise, cool, and condense — common in tropical regions." },
    ],
  },
  {
    id: "science-1",
    title: "Science & Technology - Set 1",
    subject: "Science & Tech",
    time: 15,
    questions: [
      { id: 1, question: "CRISPR-Cas9 is a revolutionary technology used for:", options: ["Artificial Intelligence", "Gene editing", "Quantum computing", "Space propulsion"], correct: 1, explanation: "CRISPR-Cas9 is a gene-editing tool that allows precise modification of DNA sequences, revolutionizing genetics and medicine." },
      { id: 2, question: "India's GSLV rocket uses which type of engine in its upper stage?", options: ["Solid fuel engine", "Liquid fuel engine", "Cryogenic engine", "Nuclear engine"], correct: 2, explanation: "GSLV uses an indigenous cryogenic upper stage (CUS) engine that uses liquid hydrogen and liquid oxygen as propellants." },
      { id: 3, question: "Blockchain technology is fundamentally based on:", options: ["Centralized database", "Distributed ledger", "Cloud computing", "Quantum encryption"], correct: 1, explanation: "Blockchain is a distributed ledger technology where data is stored across multiple nodes, ensuring transparency and immutability." },
      { id: 4, question: "Which Indian mission was the first to successfully orbit Mars?", options: ["Chandrayaan-1", "Mangalyaan (MOM)", "Chandrayaan-2", "Aditya-L1"], correct: 1, explanation: "Mars Orbiter Mission (Mangalyaan), launched in 2013, made India the first Asian country to reach Mars orbit." },
      { id: 5, question: "The 'Internet of Things' (IoT) primarily refers to:", options: ["A faster internet protocol", "Interconnected smart devices", "A social media platform", "A type of cloud storage"], correct: 1, explanation: "IoT refers to the network of physical devices embedded with sensors and connectivity to exchange data over the internet." },
      { id: 6, question: "Which vitamin deficiency causes Night Blindness?", options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], correct: 0, explanation: "Vitamin A deficiency leads to night blindness (nyctalopia) as it is essential for the production of rhodopsin in the retina." },
      { id: 7, question: "5G technology primarily operates in which frequency band range?", options: ["Below 1 GHz", "1-6 GHz and 24-100 GHz", "100-200 GHz", "Above 300 GHz"], correct: 1, explanation: "5G operates in sub-6 GHz (for coverage) and mmWave 24-100 GHz (for high speed), enabling massive IoT and ultra-low latency." },
      { id: 8, question: "Quantum computing uses which basic unit of information?", options: ["Bit", "Byte", "Qubit", "Pixel"], correct: 2, explanation: "Quantum computers use qubits which can exist in superposition (both 0 and 1 simultaneously), enabling exponential computing power." },
      { id: 9, question: "The Gaganyaan mission aims to:", options: ["Land on the Moon", "Send humans to space", "Explore Mars surface", "Build a space station"], correct: 1, explanation: "Gaganyaan is India's first crewed spaceflight mission by ISRO, aiming to send Indian astronauts to low Earth orbit." },
      { id: 10, question: "mRNA vaccines work by:", options: ["Introducing weakened virus", "Using viral DNA", "Instructing cells to produce viral protein", "Blocking virus receptors"], correct: 2, explanation: "mRNA vaccines provide genetic instructions for cells to produce a harmless viral protein, triggering an immune response." },
    ],
  },
  {
    id: "environment-1",
    title: "Environment & Ecology - Set 1",
    subject: "Environment",
    time: 15,
    questions: [
      { id: 1, question: "The Paris Agreement on climate change was adopted in:", options: ["2012", "2015", "2018", "2020"], correct: 1, explanation: "The Paris Agreement was adopted in 2015 at COP21, aiming to limit global warming to well below 2°C above pre-industrial levels." },
      { id: 2, question: "Which of the following is NOT a greenhouse gas?", options: ["Carbon dioxide", "Methane", "Nitrogen", "Nitrous oxide"], correct: 2, explanation: "Nitrogen (N₂) is not a greenhouse gas. It makes up ~78% of the atmosphere but does not trap heat like CO₂, CH₄, or N₂O." },
      { id: 3, question: "The 'Red Data Book' is published by:", options: ["UNEP", "IUCN", "WWF", "UNESCO"], correct: 1, explanation: "The IUCN Red List (Red Data Book) is the world's most comprehensive inventory of the conservation status of species." },
      { id: 4, question: "Ramsar Convention deals with the conservation of:", options: ["Forests", "Wetlands", "Deserts", "Mountains"], correct: 1, explanation: "The Ramsar Convention (1971) is an intergovernmental treaty for the conservation and wise use of wetlands." },
      { id: 5, question: "Which Indian national park is famous for the one-horned rhinoceros?", options: ["Jim Corbett", "Kaziranga", "Ranthambore", "Gir"], correct: 1, explanation: "Kaziranga National Park in Assam hosts two-thirds of the world's one-horned rhinoceros population." },
      { id: 6, question: "The ozone layer is primarily found in which layer of the atmosphere?", options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], correct: 1, explanation: "The ozone layer resides in the stratosphere (15-35 km altitude), absorbing harmful UV radiation from the sun." },
      { id: 7, question: "Coral bleaching is primarily caused by:", options: ["Ocean acidification only", "Rise in sea temperature", "Overfishing", "Tidal changes"], correct: 1, explanation: "Coral bleaching occurs when stressed corals (primarily from rising temperatures) expel symbiotic algae (zooxanthellae), turning white." },
      { id: 8, question: "The concept of 'carbon credits' originated from:", options: ["Paris Agreement", "Kyoto Protocol", "Montreal Protocol", "Stockholm Convention"], correct: 1, explanation: "Carbon credits emerged from the Kyoto Protocol (1997) as a market-based mechanism to reduce greenhouse gas emissions." },
      { id: 9, question: "Which biosphere reserve in India was the first to be included in the UNESCO MAB network?", options: ["Nilgiri", "Nanda Devi", "Sundarbans", "Gulf of Mannar"], correct: 0, explanation: "Nilgiri Biosphere Reserve was the first Indian biosphere reserve included in UNESCO's Man and Biosphere (MAB) programme in 2000." },
      { id: 10, question: "E-waste contains which of the following hazardous substances?", options: ["Only plastics", "Lead, mercury, and cadmium", "Only copper", "Only glass"], correct: 1, explanation: "E-waste contains toxic heavy metals like lead, mercury, cadmium, and brominated flame retardants that pose serious environmental and health risks." },
    ],
  },
];

const subjectColors: Record<string, string> = {
  Polity: "bg-blue-100 text-blue-700",
  Economy: "bg-emerald-100 text-emerald-700",
  History: "bg-amber-100 text-amber-700",
  Geography: "bg-teal-100 text-teal-700",
  "Science & Tech": "bg-purple-100 text-purple-700",
  Environment: "bg-green-100 text-green-700",
};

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
    if (timeLeft <= 0) { handleSubmit(); return; }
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
      user_id: user.id, test_id: activeTest.id, test_title: activeTest.title,
      answers, score, total_questions: activeTest.questions.length,
      time_taken_seconds: activeTest.time * 60 - timeLeft, completed: true,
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
          <p className="text-muted-foreground mt-1">Practice tests with detailed analysis across all UPSC subjects</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_TESTS.map((t, i) => (
            <div key={t.id} className="rounded-xl border border-border bg-card p-5 shadow-card hover:shadow-elevated transition-all duration-300 group animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">{t.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{t.questions.length} questions · {t.time} min</p>
                </div>
                <Badge className={subjectColors[t.subject] || "bg-muted text-muted-foreground"} variant="secondary">{t.subject}</Badge>
              </div>
              <Button className="gradient-bg w-full" size="sm" onClick={() => startTest(t)}>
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
        <Button variant="ghost" onClick={() => setActiveTest(null)}><ArrowLeft className="h-4 w-4 mr-2" /> Back to Tests</Button>
        <div className="rounded-xl border border-border bg-card p-6 shadow-card text-center animate-fade-in">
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
              <div key={q.id} className={`rounded-xl border p-5 shadow-card animate-fade-in ${isCorrect ? "border-emerald-200 bg-emerald-50/50" : "border-red-200 bg-red-50/50"}`} style={{ animationDelay: `${i * 50}ms` }}>
                <div className="flex items-start gap-2">
                  {isCorrect ? <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5" /> : <XCircle className="h-5 w-5 text-red-500 mt-0.5" />}
                  <div className="flex-1">
                    <p className="font-medium text-sm">Q{i + 1}. {q.question}</p>
                    <div className="mt-2 space-y-1 text-sm">
                      {q.options.map((opt, oi) => (
                        <div key={oi} className={`px-3 py-1.5 rounded ${oi === q.correct ? "bg-emerald-100 text-emerald-700 font-medium" : oi === userAnswer && oi !== q.correct ? "bg-red-100 text-red-700" : "text-muted-foreground"}`}>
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
    <div className="max-w-3xl space-y-6 animate-fade-in">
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
            <div key={i} className={`flex items-center space-x-3 rounded-lg border p-3 cursor-pointer transition-all duration-200 ${answers[q.id] === i ? "border-primary bg-primary/5 scale-[1.01]" : "border-border hover:bg-muted/50 hover:border-primary/30"}`}>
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
