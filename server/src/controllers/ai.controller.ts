import { Request, Response } from 'express';
import OpenAI from 'openai';
import { getPineconeClient } from '../config/pinecone';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const diagnoseSymptoms = async (req: Request, res: Response): Promise<any> => {
  try {
    const { symptoms, location } = req.body;

    if (!symptoms) {
      return res.status(400).json({ success: false, message: 'Symptoms required' });
    }

    // 1. Embed symptom query
    const embeddingResponse = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: symptoms,
      encoding_format: 'float',
    });
    const queryEmbedding = embeddingResponse.data[0].embedding;

    // 2. Similarity search in Pinecone `diseases` index
    let detectedDiseases: any[] = [];
    try {
      const pinecone = getPineconeClient();
      const diseasesIndex = pinecone.index('diseases');
      const searchRes = await diseasesIndex.query({
        topK: 3,
        vector: queryEmbedding,
        includeMetadata: true,
      });
      // Extract matches
      detectedDiseases = searchRes.matches || [];
    } catch (pcError) {
      console.warn('Pinecone diseases search failed (index might not exist). Proceeding purely with GPT-4o:', pcError);
    }

    // Prepare context from vector DB if available
    const contextMap = detectedDiseases.map(d => `${d.metadata?.name}: ${d.metadata?.description}`).join('. ');

    // 3. Generate summary and specialist recommendation with GPT-4o
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are an AI diagnostic assistant. Provide plain-language explanations for possible diseases base on symptoms, and suggest recommended doctor specializations. ${
            contextMap ? 'Base your answer primarily on these potential matches from our medical database: ' + contextMap : ''
          } Respond using JSON schema: {"explanation": "string", "recommendedSpecialization": "string", "urgencyLevel": "low|medium|high|critical"}. Note: Medical advice is for reference only.`
        },
        {
          role: 'user',
          content: symptoms
        }
      ],
      response_format: { type: 'json_object' }
    });

    const aiContent = JSON.parse(completion.choices[0].message.content || '{}');

    // 4. Doctor recommendation via Pinecone doctors index
    let recommendedDoctors: any[] = [];
    try {
      if (aiContent.recommendedSpecialization) {
         // Embed specialization
         const specEmbedRes = await openai.embeddings.create({
           model: 'text-embedding-3-small',
           input: aiContent.recommendedSpecialization,
         });
         
         const pinecone = getPineconeClient();
         const doctorsIndex = pinecone.index('doctors');
         const docSearchRes = await doctorsIndex.query({
           topK: 3,
           vector: specEmbedRes.data[0].embedding,
           includeMetadata: true,
         });
         recommendedDoctors = docSearchRes.matches?.map(d => d.metadata) || [];
      }
    } catch (pcError) {
      console.warn('Pinecone doctors search failed:', pcError);
    }

    return res.status(200).json({
      success: true,
      diagnosis: aiContent,
      recommendedDoctors
    });

  } catch (error: any) {
    console.error('Diagnosis Error:', error);
    return res.status(500).json({ success: false, message: 'Server error during diagnosis' });
  }
};
