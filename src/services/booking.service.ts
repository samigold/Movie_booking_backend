import { sequelize } from "../db/sequelize";
import { Seat } from "../models/seat.model";
import { Booking } from "../models/booking.model";
import { SeatRepository } from "../repositories/seat.repository";
import { BookingStrategy } from "./strategy/booking.strategy";
import { withLock } from '../utils/lock';

export class BookingService {
    constructor(private bookingStrategy: BookingStrategy) {}

    async bookSeat(seatId: number) {
        //return this.bookingStrategy.book(seatId);
        return withLock(`seat:${seatId}`, async () => {
            return sequelize.transaction(async (t) => {
                const seat = await Seat.findByPk(seatId, {
                    lock: t.LOCK.UPDATE,
                    transaction: t
                });

            if (!seat || seat.status === 'booked') {
                return false;
            }

            seat.status = 'booked';
            await seat.save({ transaction: t });

            return Booking.create(
                { seatId, status: 'pending' },
                { transaction: t }
            );
        });
        });
    }


    async getAvailableSeats(): Promise<Seat[]> {
        return this.bookingStrategy.getAvailableSeats();
    }

    async cancelSeatBooking(seatId: number): Promise<boolean> {
        return this.bookingStrategy.cancel(seatId);
    }
}