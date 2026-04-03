import { Request, Response } from 'express';
import { OpenAI } from 'openai';
import User from '../models/user.model';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const handleChat = async (req: Request, res: Response): Promise<any> => {
  try {
    const { messages } = req.body;
    const userIdString = (req as any).user.user_id; 

    const user = await User.findOne({ firebaseUid: userIdString });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    // Prepend system message to constrain the AI as an expert healthcare assistant
    const systemPrompt = {
      role: 'system',
      content: 'You are HealthConcern AI, an expert medical and healthcare platform assistant for Bangladesh & South Asia. You can help users find doctors, interpret symptoms critically, discuss hygienic standards, and guide them on platform usage. If they ask about specific hospital pricing or doctors, prompt them to use the "Find Hospitals" map. Always remain professional, empathetic, and reiterate that you DO NOT replace an actual certified doctor.'
    };

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Cost efficient for general chat
      messages: [systemPrompt, ...messages],
      max_tokens: 500,
      temperature: 0.5,
    });

    const reply = completion.choices[0].message.content;

    return res.status(200).json({ success: true, reply });

  } catch (error) {
    console.error('Chat AI Error:', error);
    return res.status(500).json({ success: false, message: 'HealthConcern AI is currently unavailable.' });
  }
};
