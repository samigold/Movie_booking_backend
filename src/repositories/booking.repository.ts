import { Booking } from "../models/booking.model";
import { Transaction } from "sequelize/types";

export class BookingRepository {
    async create(
        seatId: number,
        transaction?: Transaction
    ): Promise<Booking> {
        return Booking.create(
            { seatId, status: 'pending' },
            { transaction }
        );
    }

    async markPaid(bookingId: number) {
        await Booking.update(
            { status: 'paid' },
            { where: { id: bookingId } }
        );
    }
}