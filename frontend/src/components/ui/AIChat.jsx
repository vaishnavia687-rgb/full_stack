
import React, { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import API from '../../services/api';

const AIChat = () => {
    const [prompt, setPrompt] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!prompt.trim()) return;

        try {
            setLoading(true);
            setAnswer("");

            const response = await API.post('/ai/ask', {
                prompt: prompt
            });

            setAnswer(response.data.answer);

        } catch (error) {
            console.error("AI Error:", error);
            setAnswer("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>AI assistant</h1>

            <form onSubmit={handleSubmit}>
                <Textarea
                    rows={4}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask anything..."
                />

                <Button type="submit" disabled={loading || !prompt.trim()}>
                    {loading ? "Thinking..." : "Ask AI"}
                </Button>
            </form>

            {answer && (
                <>
                    <h1>AI response:</h1>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {answer}
                    </ReactMarkdown>
                </>
            )}
        </div>
    );
};

export default AIChat;
