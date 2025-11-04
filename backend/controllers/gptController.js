const axios = require("axios");

exports.analyzeData = async (req, res) => {
  try {
    console.log("🔍 GPT Request Body:", req.body);

    const { data } = req.body;
    if (!data) {
      return res.status(400).json({ error: "No data provided" });
    }

    const parsed = JSON.parse(data);
    const prompt = `Analyze the following transactions and detect anomalies or fraud:\n\nCheques:\n${JSON.stringify(parsed.cheques, null, 2)}\n\nCash Entries:\n${JSON.stringify(parsed.cashEntries, null, 2)}`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a financial fraud detection assistant.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 300,
        temperature: 0.5,
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",  // replace with your app URL in production
        },
      }
    );

    const analysis = response.data.choices[0].message.content.trim();
    res.json({ analysis });
  } catch (err) {
    console.error("GPT API error:", err.response?.data || err.message || err);
    res.status(500).json({ error: "GPT analysis failed" });
  }
};
