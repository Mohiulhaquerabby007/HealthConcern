import 'dotenv/config';
import http from 'http';
import app from './app';
import { connectDB } from './config/db';
import { initPinecone } from './config/pinecone';
import { Server } from 'socket.io';

const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // When a user hits the SOS button
  socket.on('emergency_sos', (data) => {
    console.log(`EMERGENCY SOS RECEIVED: User ${data.userId} at [${data.lat}, ${data.lng}]`);
    
    // Broadcast to all connected clients (in a real app, strict room-based hospital filtering)
    io.emit('sos_alert_broadcast', {
       message: 'URGENT: Cardiac/Severe SOS reported nearby!',
       location: { lat: data.lat, lng: data.lng },
       userId: data.userId,
       timestamp: new Date()
    });
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    
    // Initialize Pinecone
    await initPinecone();

    server.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Error starting server: ${error}`);
    process.exit(1);
  }
};

startServer();
