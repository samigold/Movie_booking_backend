import { Request, Response} from 'express';
import { BookingService } from '../services/booking.service';
import { successResponse, errorResponse } from '../utils/response';
export class BookingController {
    constructor(private bookingService: BookingService) {}

    book = async (req: Request, res: Response) => {
        const seatId = Number(req.params.id);
        const success = await this.bookingService.bookSeat(seatId);

        if (!success) {
            //return res.status(409).json({ message: 'Seat is already booked or does not exist' });
            errorResponse(res, 409, 'Seat is already booked')
        }

        //res.json({ message: 'Seat booked successfully' });
        successResponse(res, null, 'Seat booked successfully');
    };

    getAvailableSeats = async (req: Request, res: Response) => {
        const hasAvailableSeats = await this.bookingService.getAvailableSeats();
        if (hasAvailableSeats.length === 0) {
            //return res.status(404).json({ message: 'No available seats' });
            errorResponse(res, 404, 'No available seats')
        }

        //res.json({ message: 'Seats are available for booking', seats: hasAvailableSeats });
        successResponse(res, hasAvailableSeats, 'Seats are available for booking');
    };

    cancelBooking = async (req: Request, res: Response) => {
        const seatId = Number(req.params.id);
        const success = await this.bookingService.cancelSeatBooking(seatId);

        if (!success) {
            //return res.status(404).json({ message: 'Seat is not booked or does not exist' });
            errorResponse(res, 404, 'Seat is not booked or does not exist');
        }

        //res.json({ message: 'Booking cancelled successfully' });
        successResponse(res, seatId, 'Booking cancelled successfully');
    }
}