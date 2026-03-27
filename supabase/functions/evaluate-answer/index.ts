import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { questionType, question, answer, wordLimit } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const systemPrompt = `You are an expert UPSC Civil Services Examination evaluator with deep knowledge of the UPSC marking scheme, syllabus, and answer-writing standards. Evaluate the given answer critically and provide structured feedback.

You must respond using the evaluate_answer tool.`;

    const userPrompt = `Question Type: ${questionType}
${question ? `Question: ${question}` : ""}
Word Limit: ${wordLimit} words
Answer: ${answer}`;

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
        tools: [{
          type: "function",
          function: {
            name: "evaluate_answer",
            description: "Provide structured UPSC answer evaluation",
            parameters: {
              type: "object",
              properties: {
                score: { type: "number", description: "Score out of 10 with one decimal" },
                strengths: { type: "array", items: { type: "string" }, description: "3-5 specific strengths" },
                weaknesses: { type: "array", items: { type: "string" }, description: "3-5 specific weaknesses" },
                suggestions: { type: "array", items: { type: "string" }, description: "3-5 actionable suggestions" },
                upsc_relevance: { type: "array", items: { type: "string" }, description: "3-4 UPSC relevance points" },
                detailed_feedback: { type: "string", description: "2-3 paragraph detailed feedback" },
              },
              required: ["score", "strengths", "weaknesses", "suggestions", "upsc_relevance", "detailed_feedback"],
              additionalProperties: false,
            },
          },
        }],
        tool_choice: { type: "function", function: { name: "evaluate_answer" } },
      }),
    });

    if (!response.ok) {
      const status = response.status;
      if (status === 429) return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      if (status === 402) return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      throw new Error(`AI gateway error: ${status}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall) throw new Error("No evaluation returned");

    const evaluation = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(evaluation), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("evaluate-answer error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
