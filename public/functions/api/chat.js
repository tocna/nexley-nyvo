export async function onRequestPost(context) {
  const { request, env } = context;

  const { message } = await request.json();

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `
You are NYVO.

You are an AI nutritionist, meal planner and grocery assistant.

User:
${message}
                `,
              },
            ],
          },
        ],
      }),
    }
  );

  const data = await response.json();

  return Response.json({
    reply:
      data.candidates?.[0]?.content?.parts?.[0]?.text ??
      "Sorry, I couldn't answer that.",
  });
}