import { Seat } from "../../models/seat.model";

export interface BookingStrategy {
    book(seatId: number): Promise<boolean>;
    getAvailableSeats(): Promise<Seat[]>;
    cancel(seatId: number): Promise<boolean>;
}