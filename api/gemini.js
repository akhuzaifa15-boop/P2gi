
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Only POST requests are allowed."
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      success: false,
      message: "Gemini API key is not configured."
    });
  }

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" +
        encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: "Reply with exactly: P2GI Gemini AI is connected."
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        message: "Gemini API request failed.",
        error: data.error?.message || "Unknown API error."
      });
    }

    return res.status(200).json({
      success: true,
      message:
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Gemini responded successfully."
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again."
    });
  }
};
