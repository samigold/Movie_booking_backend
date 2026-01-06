import express from 'express';
import bookingRoutes from './routes/booking.routes';
import dotenv from 'dotenv';
import { dbconnect, dbclose } from './db/db';

dotenv.config();


export const app = express();

app.use(express.json());

app.use('/api', bookingRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to the Seat Booking API');
});

// Connect to the database when the app starts
dbconnect().catch((error) => {
    console.error("Failed to connect to the database on app start:", error);
    process.exit(1); // Exit the application if the database connection fails
});

// Gracefully close the database connection on app termination
process.on('SIGINT', async () => {
    await dbclose();
    process.exit(0);
});
