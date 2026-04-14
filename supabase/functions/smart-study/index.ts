import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { content, mode } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    let systemPrompt = "";
    let userPrompt = "";
    let toolDef: any = null;

    if (mode === "analyze") {
      systemPrompt = `You are an expert educational psychologist and UPSC mentor. Analyze the provided study material and create a comprehensive learning strategy. Focus on:
1. Pedagogy techniques (spaced repetition, active recall, Feynman technique, etc.)
2. Memory tricks and mnemonics specific to the content
3. Key concepts extraction with connections to UPSC syllabus
4. Recommended study schedule for mastering this content
5. Practice questions to test understanding`;

      userPrompt = `Analyze this study material and provide a complete learning strategy:\n\n${content}`;

      toolDef = {
        name: "analyze_study_material",
        description: "Analyze study material and provide learning strategies",
        parameters: {
          type: "object",
          properties: {
            summary: { type: "string", description: "Brief summary of the content (2-3 sentences)" },
            key_concepts: {
              type: "array",
              items: { type: "object", properties: { concept: { type: "string" }, explanation: { type: "string" } }, required: ["concept", "explanation"] },
              description: "Key concepts extracted from the material"
            },
            pedagogy_techniques: {
              type: "array",
              items: { type: "object", properties: { technique: { type: "string" }, how_to_apply: { type: "string" } }, required: ["technique", "how_to_apply"] },
              description: "Learning techniques best suited for this material"
            },
            mnemonics: {
              type: "array",
              items: { type: "object", properties: { topic: { type: "string" }, mnemonic: { type: "string" } }, required: ["topic", "mnemonic"] },
              description: "Memory tricks and mnemonics for key facts"
            },
            study_plan: {
              type: "object",
              properties: {
                day1: { type: "string" },
                day3: { type: "string" },
                day7: { type: "string" },
                day14: { type: "string" },
                day30: { type: "string" },
              },
              required: ["day1", "day3", "day7", "day14", "day30"],
              description: "Spaced repetition schedule"
            },
            practice_questions: {
              type: "array",
              items: { type: "object", properties: { question: { type: "string" }, answer: { type: "string" }, type: { type: "string", enum: ["mcq", "short", "analytical"] } }, required: ["question", "answer", "type"] },
              description: "Practice questions for self-assessment"
            },
            upsc_relevance: { type: "string", description: "How this content maps to UPSC syllabus (GS papers)" },
            difficulty_level: { type: "string", enum: ["beginner", "intermediate", "advanced"] },
          },
          required: ["summary", "key_concepts", "pedagogy_techniques", "mnemonics", "study_plan", "practice_questions", "upsc_relevance", "difficulty_level"],
        },
      };
    } else if (mode === "quiz_feedback") {
      systemPrompt = `You are a UPSC mentor. Based on quiz performance, provide personalized recommendations for improvement, consistency habits, and a growth plan.`;
      userPrompt = `Quiz results and study material context:\n\n${content}\n\nProvide detailed recommendations.`;
      toolDef = {
        name: "quiz_recommendations",
        description: "Provide recommendations based on quiz performance",
        parameters: {
          type: "object",
          properties: {
            score_analysis: { type: "string", description: "Analysis of the quiz performance" },
            weak_areas: { type: "array", items: { type: "string" }, description: "Topics that need more work" },
            strong_areas: { type: "array", items: { type: "string" }, description: "Topics well understood" },
            recommendations: { type: "array", items: { type: "string" }, description: "Specific study recommendations" },
            consistency_tips: { type: "array", items: { type: "string" }, description: "Tips for building consistent study habits" },
            growth_plan: { type: "string", description: "A 2-week growth plan" },
          },
          required: ["score_analysis", "weak_areas", "strong_areas", "recommendations", "consistency_tips", "growth_plan"],
        },
      };
    } else {
      throw new Error("Invalid mode. Use 'analyze' or 'quiz_feedback'.");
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
    console.error("smart-study error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
