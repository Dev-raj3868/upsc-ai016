import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { mode, question, answer, examStage } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    let systemPrompt = "";
    let userPrompt = "";
    let toolDef: any = null;

    if (mode === "generate_question") {
      systemPrompt = `You are a UPSC interview board chairman. Generate a realistic UPSC Personality Test (interview) question. Questions should test personality, opinion, current affairs awareness, and ethical reasoning. Tailor to ${examStage || "general"} level.`;
      userPrompt = "Generate one UPSC interview question that tests the candidate's personality, awareness, and analytical thinking. Make it thought-provoking and realistic.";
      toolDef = {
        name: "generate_interview_question",
        description: "Generate a UPSC interview question",
        parameters: {
          type: "object",
          properties: {
            question: { type: "string", description: "The interview question" },
            category: { type: "string", enum: ["personality", "current_affairs", "ethics", "opinion", "situational"] },
            tip: { type: "string", description: "A brief tip on how to approach this question" },
          },
          required: ["question", "category", "tip"],
        },
      };
    } else if (mode === "evaluate_answer") {
      systemPrompt = `You are a UPSC interview board evaluator. Evaluate the candidate's answer for a personality test. Assess communication clarity, content depth, balanced perspective, confidence, and personality traits demonstrated.`;
      userPrompt = `Question: "${question}"\n\nCandidate's Answer: "${answer}"\n\nEvaluate this interview response comprehensively.`;
      toolDef = {
        name: "evaluate_interview_answer",
        description: "Evaluate a UPSC interview answer",
        parameters: {
          type: "object",
          properties: {
            score: { type: "number", description: "Score out of 10" },
            communication: { type: "string", description: "Feedback on communication clarity" },
            content_depth: { type: "string", description: "Feedback on content and knowledge" },
            personality_traits: { type: "array", items: { type: "string" }, description: "Positive personality traits demonstrated" },
            improvement_areas: { type: "array", items: { type: "string" }, description: "Areas to improve" },
            refined_answer: { type: "string", description: "A model/refined version of the answer" },
            overall_feedback: { type: "string", description: "Overall assessment" },
          },
          required: ["score", "communication", "content_depth", "personality_traits", "improvement_areas", "refined_answer", "overall_feedback"],
        },
      };
    } else {
      throw new Error("Invalid mode. Use 'generate_question' or 'evaluate_answer'.");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        tools: [{ type: "function", function: toolDef }],
        tool_choice: { type: "function", function: { name: toolDef.name } },
      }),
    });

    if (!response.ok) {
      const status = response.status;
      if (status === 429) return new Response(JSON.stringify({ error: "Rate limit exceeded." }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      if (status === 402) return new Response(JSON.stringify({ error: "AI credits exhausted." }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      throw new Error(`AI gateway error: ${status}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    const result = toolCall ? JSON.parse(toolCall.function.arguments) : null;

    return new Response(JSON.stringify({ result }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("interview-prep error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
