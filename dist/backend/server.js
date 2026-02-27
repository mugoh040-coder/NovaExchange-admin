"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
const index_1 = __importDefault(require("./routes/index"));
const index_2 = __importDefault(require("./config/index"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Middleware
app.use((0, cors_1.default)());
app.use(body_parser_1.default.json());
app.use(body_parser_1.default.urlencoded({ extended: true }));
// Serve static files from public folder
app.use(express_1.default.static(path_1.default.join(__dirname, '../../public')));
// Routes
app.use('/api', index_1.default);
// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({ message: 'Server error' });
});
// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    // Silently ignore unhandled rejections (MongoDB connection errors in demo mode)
});
// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    // Silently ignore uncaught exceptions
});
// Start server FIRST (non-blocking)
const server = app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📱 Open: http://localhost:${PORT}/`);
    // Try to connect to DB AFTER server starts (non-blocking, fire and forget)
    setTimeout(() => {
        const options = {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 2000,
            socketTimeoutMS: 2000,
            connectTimeoutMS: 2000,
            retryWrites: false,
            maxPoolSize: 1
        };
        // Attempt to connect - don't block if it fails
        mongoose_1.default.connect(index_2.default.DB_URI, options);
        // Setup event listeners for connection status
        mongoose_1.default.connection.on('connected', () => {
            console.log('✅ Database connected successfully');
        });
        mongoose_1.default.connection.on('error', () => {
            // Silently ignore - demo mode active
        });
        mongoose_1.default.connection.on('disconnected', () => {
            // Silently ignore - demo mode active
        });
    }, 100);
});
exports.default = server;
