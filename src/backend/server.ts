import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import cors from 'cors';
import routes from './routes/index';
import config from './config/index';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static(path.join(__dirname, '../../public')));

// Routes
app.use('/api', routes);

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Error:', err.message);
    res.status(500).json({ message: 'Server error' });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason: any, promise: Promise<any>) => {
    // Silently ignore unhandled rejections (MongoDB connection errors in demo mode)
});

// Handle uncaught exceptions
process.on('uncaughtException', (error: Error) => {
    // Silently ignore uncaught exceptions
});
// Start server FIRST (non-blocking)
const server = app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📱 Open: http://localhost:${PORT}/`);
    
    // Try to connect to DB AFTER server starts (non-blocking, fire and forget)
    setTimeout(() => {
        const options: any = {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 2000,
            socketTimeoutMS: 2000,
            connectTimeoutMS: 2000,
            retryWrites: false,
            maxPoolSize: 1
        };

        // Attempt to connect - don't block if it fails
        mongoose.connect(config.DB_URI, options);
        
        // Setup event listeners for connection status
        mongoose.connection.on('connected', () => {
            console.log('✅ Database connected successfully');
        });
        
        mongoose.connection.on('error', () => {
            // Silently ignore - demo mode active
        });
        
        mongoose.connection.on('disconnected', () => {
            // Silently ignore - demo mode active
        });
    }, 100);
});

export default server;