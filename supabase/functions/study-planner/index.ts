import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { examStage, subjects, dailyStudyHours } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are a UPSC study planner AI. Generate a personalized daily study schedule.`,
          },
          {
            role: "user",
            content: `Create a daily study plan for a UPSC ${examStage} aspirant who studies ${dailyStudyHours} hours/day and focuses on: ${subjects.join(", ")}.

Return a JSON object with this exact structure:
{
  "slots": [
    { "time": "6:00 AM - 8:00 AM", "subject": "Subject Name", "topic": "Specific topic", "type": "study|revision|practice|break" }
  ],
  "tips": ["tip1", "tip2", "tip3"]
}

Rules:
- Create time slots that fit within ${dailyStudyHours} hours
- Include a mix of study, revision, practice (answer writing/MCQs), and short breaks
- Distribute subjects evenly across the day
- Start early morning with harder subjects
- Include current affairs reading
- Add answer writing practice for Mains aspirants
- Keep each slot 1-2 hours max
- Return ONLY valid JSON, no markdown or extra text`,
          },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "generate_study_plan",
              description: "Generate a structured daily study plan",
              parameters: {
                type: "object",
                properties: {
                  slots: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        time: { type: "string" },
                        subject: { type: "string" },
                        topic: { type: "string" },
                        type: { type: "string", enum: ["study", "revision", "practice", "break"] },
                      },
                      required: ["time", "subject", "topic", "type"],
                    },
                  },
                  tips: {
                    type: "array",
                    items: { type: "string" },
                  },
                },
                required: ["slots", "tips"],
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "generate_study_plan" } },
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
    const plan = toolCall ? JSON.parse(toolCall.function.arguments) : null;

    return new Response(JSON.stringify({ plan }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("study-planner error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
