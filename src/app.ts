import express from 'express';
import bookingRoutes from './routes/booking.routes';


export const app = express();

app.use(express.json());

app.use('/api', bookingRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to the Seat Booking API');
});
