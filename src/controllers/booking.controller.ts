import { Request, Response} from 'express';
import { BookingService } from '../services/booking.service';

export class BookingController {
    constructor(private bookingService: BookingService) {}

    book = async (req: Request, res: Response) => {
        const seatId = Number(req.params.id);
        const success = await this.bookingService.bookSeat(seatId);

        if (!success) {
            return res.status(409).json({ message: 'Seat is already booked or does not exist' });
        }

        res.json({ message: 'Seat booked successfully' });
    };

    getAvailableSeats = async (req: Request, res: Response) => {
        const hasAvailableSeats = await this.bookingService.getAvailableSeats();
        if (hasAvailableSeats.length === 0) {
            return res.status(404).json({ message: 'No available seats' });
        }

        res.json({ message: 'Seats are available for booking', seats: hasAvailableSeats });
    };
}