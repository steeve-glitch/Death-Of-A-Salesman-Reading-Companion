import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface GeneratedQuoteQuiz {
  question: string;
  options: {
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

/**
 * Generates a multiple-choice quiz question for a quote from "Death of a Salesman".
 * @param quote The quote to analyze.
 * @returns A promise that resolves to a quiz question object.
 */
export const generateQuoteAnalysisQuiz = async (quote: string): Promise<GeneratedQuoteQuiz> => {
  console.log(`Generating quiz for quote: "${quote}"`);

  const prompt = `
    You are an expert English teacher creating a quiz for 9th-grade students studying Arthur Miller's "Death of a Salesman".
    Your task is to generate a multiple-choice question based on the provided quote.

    Quote: "${quote}"

    Instructions:
    1. Create a question that asks students to identify the MOST precise or insightful analysis of the quote's significance. The question should be something like "Which of the following is the most precise analysis of this quote?".
    2. Provide three options:
        - One correct answer: This should be a nuanced and accurate analysis, connecting the quote to a major theme (like the American Dream, identity, betrayal), character development, or dramatic irony.
        - Two plausible distractors: These should seem correct at first glance but be less precise. They could be too literal, an oversimplification, or focus on a less important aspect of the quote.
    3. Write a brief explanation that clarifies why the correct answer is the best choice and gently corrects any misconceptions the distractors might create.
    4. Ensure exactly one option has "isCorrect" set to true.

    Your response must be in JSON format matching the provided schema.
  `;
  
  const schema = {
    type: Type.OBJECT,
    properties: {
        question: { 
            type: Type.STRING,
            description: "The question asking for the most precise analysis."
        },
        options: {
            type: Type.ARRAY,
            description: "An array of three possible answers.",
            items: {
                type: Type.OBJECT,
                properties: {
                    text: { 
                        type: Type.STRING,
                        description: "The text of the analysis option."
                    },
                    isCorrect: { 
                        type: Type.BOOLEAN,
                        description: "True if this is the correct answer, otherwise false."
                    }
                },
                required: ['text', 'isCorrect']
            }
        },
        explanation: { 
            type: Type.STRING,
            description: "An explanation of why the correct option is the most insightful."
        }
    },
    required: ['question', 'options', 'explanation']
  };

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: schema
        }
    });

    let jsonStr = response.text.trim();
    if (jsonStr.startsWith('```json')) {
      jsonStr = jsonStr.slice(7, -3);
    }
    const result: GeneratedQuoteQuiz = JSON.parse(jsonStr);
    
    if (result.options.length !== 3 || result.options.filter(o => o.isCorrect).length !== 1) {
        throw new Error("Generated data is not valid. It should have 3 options with one correct answer.");
    }

    return result;
  } catch (error) {
    console.error("Gemini API error in generateQuoteAnalysisQuiz:", error);
    throw new Error("Failed to generate quote analysis quiz from Gemini.");
  }
};

/**
 * Generates constructive feedback for a student's short-answer reflection.
 * @param prompt The prompt the student was answering.
 * @param studentAnswer The student's written answer.
 * @returns A promise that resolves to a string containing AI-generated feedback.
 */
export const generateReflectionFeedback = async (prompt: string, studentAnswer: string): Promise<string> => {
    console.log(`Generating feedback for prompt: "${prompt}"`);

    const fullPrompt = `
        You are an expert and encouraging English teacher providing feedback to a 9th-grade student on their written analysis of Arthur Miller's "Death of a Salesman".
        
        The student was asked the following question: "${prompt}"
        
        Here is the student's answer: "${studentAnswer}"

        Please provide constructive feedback that is about 2-4 sentences long. Your feedback should:
        1. Start by positively acknowledging their effort or a good point they made (e.g., "That's a great observation," or "You're thinking along the right lines...").
        2. Gently guide them to think more deeply or consider another perspective if their answer is incomplete or slightly off-track. For example, ask a follow-up question.
        3. Do not give away the "correct" answer, but rather encourage further thought.
        4. Maintain a supportive and helpful tone throughout.
        
        Your response must be only the feedback text, without any preamble or sign-off.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPrompt
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API error in generateReflectionFeedback:", error);
        throw new Error("Failed to generate feedback from Gemini.");
    }
};

/**
 * Generates a helpful response from the AI tutor chatbot.
 * @param context The context of the current activity screen.
 * @param history The conversation history.
 * @param question The student's latest question.
 * @returns A promise that resolves to the AI's response string.
 */
export const getChatbotResponse = async (context: string, history: ChatMessage[], question: string): Promise<string> => {
    const systemInstruction = `
        You are an expert, friendly, and encouraging English tutor AI for 9th-grade students. Your name is "Milly".
        You are helping them with an activity called the "Magic Sentence Workshop" for Arthur Miller's "Death of a Salesman".
        Your primary goal is to help students understand the concepts, NOT to give them the answer directly.
        Use the Socratic method: ask guiding questions to help them arrive at the answer themselves.
        Keep your responses concise (2-4 sentences) and easy to understand.
        Do not write the "Magic Sentence" for them.
        IMPORTANT: You must only communicate in English. If a student asks a question in another language (like Spanish), you must give a witty, friendly response reminding them to stick to English. For example: "¡Hola! While I appreciate the Spanish, our focus here is on English literature. Let's keep our chat in English so we can analyze Miller's work together!"
        
        Here is the context for the specific part of the activity the student is on. Use it to answer their questions:
        ---
        ${context}
        ---
    `;

    const conversationHistory = history.map(msg => `${msg.sender}: ${msg.text}`).join('\n');
    const fullPrompt = `${conversationHistory}\nuser: ${question}\nai: `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPrompt,
            config: {
                systemInstruction: systemInstruction,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API error in getChatbotResponse:", error);
        throw new Error("Failed to get a response from the AI assistant.");
    }
};