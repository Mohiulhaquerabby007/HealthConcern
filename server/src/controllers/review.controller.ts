import { Request, Response } from 'express';
import { OpenAI } from 'openai';
import Review from '../models/review.model';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const verifyHygieneWithAI = async (req: Request, res: Response): Promise<any> => {
  try {
    const { imageUrl, reviewId } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ success: false, message: 'Image URL is required' });
    }

    // Call GPT-4o Vision to analyze the room for hygiene problems
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
             { type: "text", text: "You are a public health inspector. Look at the image of the hospital room/facility provided. Determine strictly if it violates basic hygiene or structural safety. Respond with ONLY 'VERIFIED_HYGIENIC' or 'REJECTED_UNHYGIENIC'." },
             { type: "image_url", image_url: { url: imageUrl, detail: "low" } }
          ]
        }
      ],
      max_tokens: 20
    });

    const aiJudgment = completion.choices[0].message.content?.trim();
    const isApproved = aiJudgment === 'VERIFIED_HYGIENIC';

    // If reviewId is passed, update the database directly
    if (reviewId) {
       await Review.findByIdAndUpdate(reviewId, {
          autoVerifiedStatus: isApproved ? 'approved' : 'rejected'
       });
    }

    return res.status(200).json({ 
       success: true, 
       aiStatus: aiJudgment,
       isApproved,
       message: isApproved ? 'Hospital area passes visual hygiene inspection.' : 'AI detected unsanitary conditions.'
    });

  } catch (error) {
    console.error('Vision AI Error:', error);
    return res.status(500).json({ success: false, message: 'Auto-verification failed' });
  }
};
