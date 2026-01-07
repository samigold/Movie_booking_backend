import { BookingStrategy } from "./booking.strategy";
import { SeatRepository } from "../../repositories/seat.repository";
import { Seat } from "../../models/seat.model";

export class FirstComeStrategy implements BookingStrategy {
    constructor(private seatRepo: SeatRepository) {}

    async book(seatId: number): Promise<boolean> {
        return this.seatRepo.bookSeat(seatId);
    }

    async getAvailableSeats(): Promise<Seat[]> {
        return this.seatRepo.getAvailableSeats();
    }

    async cancel(seatId: number): Promise<boolean> {
        return this.seatRepo.cancelSeatBooking(seatId);
    }
}