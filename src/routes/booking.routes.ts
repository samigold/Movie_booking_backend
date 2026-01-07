import { Router } from 'express';
import { BookingController } from '../controllers/booking.controller';
import { BookingService } from '../services/booking.service';
import { SeatRepository } from '../repositories/seat.repository';
import { FirstComeStrategy } from '../services/strategy/first-come.strategy';

const router = Router();

// Initialize dependencies
const seatRepo = new SeatRepository();
const strategy = new FirstComeStrategy(seatRepo);
const bookingService = new BookingService(strategy);
const bookingController = new BookingController(bookingService);



// Define routes
router.get('/available-seats', bookingController.getAvailableSeats);
router.post('/book/:id', bookingController.book);
router.put('/cancel/:id', bookingController.cancelBooking);

export default router;