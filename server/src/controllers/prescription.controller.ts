import { Request, Response } from 'express';
import { uploadToCloudinary } from '../config/cloudinary';
import Tesseract from 'tesseract.js';
import OpenAI from 'openai';
import Prescription from '../models/prescription.model';
import User from '../models/user.model';
import { getPineconeClient } from '../config/pinecone';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const uploadPrescription = async (req: Request, res: Response): Promise<any> => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const userIdString = (req as any).user.user_id; 
    const user = await User.findOne({ firebaseUid: userIdString });
    if (!user) {
         return res.status(404).json({ success: false, message: 'User not found' });
    }

    // 1. Upload to Cloudinary
    const imageUrl = await uploadToCloudinary(file.buffer, 'prescriptions');

    // 2. Perform OCR with Tesseract
    const { data: { text: ocrText } } = await Tesseract.recognize(file.buffer, 'eng');

    // 3. Extract structured info with GPT-4o
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are a medical assistant extracting information from OCR text of a prescription. Respond exclusively in valid JSON matching this schema: {"doctorName": "string", "date": "YYYY-MM-DD", "medicines": [{"name": "string", "dosage": "string"}]}. If a field is not found, leave it empty. Do not include markdown code block formatting like ```json.'
        },
        {
          role: 'user',
          content: ocrText
        }
      ],
      response_format: { type: 'json_object' }
    });

    const aiContent = completion.choices[0].message.content || '{}';
    const extractedData = JSON.parse(aiContent);

    // 4. Store in MongoDB
    const newPrescription = new Prescription({
      userId: user._id,
      doctorName: extractedData.doctorName,
      date: extractedData.date ? new Date(extractedData.date) : new Date(),
      imageUrl,
      medicines: extractedData.medicines || [],
    });
    const savedDoc = await newPrescription.save();

    // 5. Generate Embedding
    const textToEmbed = `Doctor: ${savedDoc.doctorName}. Medicines: ${savedDoc.medicines.map(m => m.name + ' ' + m.dosage).join(', ')}`;
    const embeddingResponse = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: textToEmbed,
      encoding_format: 'float',
    });
    const embedding = embeddingResponse.data[0].embedding;

    // 6. Upsert to Pinecone
    try {
      const pinecone = getPineconeClient();
      const index = pinecone.index('prescriptions');
      await index.upsert([{
        id: savedDoc._id.toString(),
        values: embedding,
        metadata: {
          userId: user._id.toString(),
          doctorName: savedDoc.doctorName || '',
          date: savedDoc.date?.toISOString() || '',
        }
      }]);
      // Update DB with Pinecone ID
      savedDoc.embeddedId = savedDoc._id.toString();
      await savedDoc.save();
    } catch (pcError) {
      console.error('Pinecone Upsert Error:', pcError);
    }

    return res.status(201).json({
      success: true,
      message: 'Prescription processed successfully',
      prescription: savedDoc
    });

  } catch (error: any) {
    console.error('Prescription Upload Error:', error);
    return res.status(500).json({ success: false, message: 'Server error parsing prescription', error: error.message });
  }
};

export const getUserPrescriptions = async (req: Request, res: Response): Promise<any> => {
  try {
    const userIdString = (req as any).user.user_id; 
    const user = await User.findOne({ firebaseUid: userIdString });
    if (!user) {
         return res.status(404).json({ success: false, message: 'User not found' });
    }

    const prescriptions = await Prescription.find({ userId: user._id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, prescriptions });

  } catch (error: any) {
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
