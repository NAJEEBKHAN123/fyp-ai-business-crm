// Public knowledge only: this route has no access to CRM records.
const knowledge = [
  { terms: ["website", "web", "app", "software", "build", "store"], fact: "Visitors can submit a website, app, or custom software inquiry for staff review. Submission is not an agreement to build it." },
  { terms: ["price", "cost", "quote", "budget", "deadline", "delivery"], fact: "There is no published price or delivery date. Staff need to review the scope before providing an estimate." },
  { terms: ["submit", "contact", "email", "project", "inquiry", "login", "account"], fact: "The project inquiry form asks for a name, company, contact email, and original request. No client account is needed." },
];

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.question !== "string" || !body.question.trim() || body.question.length > 500)
    return Response.json({ error: "Enter a question of up to 500 characters." }, { status: 400 });
  const question: string = body.question.trim();
  const words: string[] = question.toLowerCase().match(/[a-z]+/g) ?? [];
  const facts = knowledge.map(item => ({ fact: item.fact, score: item.terms.filter(term => words.includes(term)).length }))
    .filter(item => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 2).map(item => item.fact);
  const fallback = facts.join(" ") || "The public project information does not cover that question. Send an inquiry for staff to review.";
  if (!facts.length || !process.env.OLLAMA_MODEL) return Response.json({ answer: fallback });
  try {
    const response = await fetch((process.env.OLLAMA_URL || "http://127.0.0.1:11434") + "/api/chat", {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(15000),
      body: JSON.stringify({ model: process.env.OLLAMA_MODEL, stream: false, messages: [
        { role: "system", content: "Answer only from the public facts below. Do not quote prices, promise dates, or claim to submit an inquiry. If unsupported, say you do not know.\n" + facts.join("\n") },
        { role: "user", content: question },
      ] }),
    });
    if (!response.ok) return Response.json({ answer: fallback });
    const result = await response.json();
    return Response.json({ answer: typeof result.message?.content === "string" && result.message.content.trim() ? result.message.content : fallback });
  } catch {
    return Response.json({ answer: fallback });
  }
}
