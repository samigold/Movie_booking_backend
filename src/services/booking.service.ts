import { Seat } from "../models/seat.model";
import { SeatRepository } from "../repositories/seat.repository";
import { BookingStrategy } from "./strategy/booking.strategy";

export class BookingService {
    constructor(private bookingStrategy: BookingStrategy) {}

    async bookSeat(seatId: number): Promise<boolean> {
        return this.bookingStrategy.book(seatId);
    }

    async getAvailableSeats(): Promise<Seat[]> {
        return this.bookingStrategy.getAvailableSeats();
    }
}