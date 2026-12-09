
const openRouter = require("../config/openrouter");

const askAi = async (req, res) => {
    try {
        const { prompt } = req.body;
       
        

        // Validate prompt
        if (!prompt || !prompt.trim()) {
            return res.status(400).json({
                message: "Prompt is required"
            });
        }
        if(prompt.length>2000){
            res.status(400).json({message:"prompt is too long"})
        }

        // Call OpenRouter AI
        const response = await openrouter.chat.completions.create({
            model: 'nvidia/nemotron-3-ultra-550b-a55b:free',

            messages: [
                {
                    role: 'user',
                    content: prompt.trim()
                }
            ],

            max_tokens: 1000
        });

        // Get AI response
        const answer = response.choices[0].message.content;

        res.status(200).json({
            answer
        });

    } catch (error) {
        console.error("AI Error:", error.message);

        res.status(500).json({
            message: "AI service failed"
        });
    }
};

module.exports = { askAi };
