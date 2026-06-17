const fetch = require("node-fetch");

async function generateContent({ code, language }) {
    try {
        if (!process.env.GROQ_API_KEY) {
            throw new Error("GROQ_API_KEY is missing");
        }

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                messages: [
                    {
                        role: "system",
                        content: `You are a senior code reviewer.
Give practical, concise, high-signal feedback.
Always include these sections in order:
1. Summary
2. Bugs and Risks
3. Improvements
4. Time Complexity
5. Space Complexity
6. Better Version
If complexity cannot be determined exactly, state the likely complexity and why.`
                    },
                    {
                        role: "user",
                        content: `Language: ${language || "unknown"}

Review this code:

${code}`
                    }
                ]
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || `Groq request failed with status ${response.status}`);
        }

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        return data.choices[0].message.content;

    } catch (error) {
        console.error("Groq Error:", error.message);
        throw new Error(error.message || "Unable to fetch AI review");
    }
}

module.exports = generateContent;
