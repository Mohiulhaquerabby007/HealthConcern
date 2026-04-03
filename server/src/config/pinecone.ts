import { Pinecone } from '@pinecone-database/pinecone';

let pinecone: Pinecone | null = null;

export const initPinecone = async () => {
  try {
    const apiKey = process.env.PINECONE_API_KEY;
    if (!apiKey) {
      console.warn('PINECONE_API_KEY is not defined. Skipping Pinecone initialization.');
      return;
    }
    pinecone = new Pinecone({
      apiKey,
    });
    console.log('Pinecone initialized successfully');
  } catch (error) {
    console.error('Failed to initialize Pinecone:', error);
  }
};

export const getPineconeClient = () => {
  if (!pinecone) {
    throw new Error('Pinecone client not initialized');
  }
  return pinecone;
};
