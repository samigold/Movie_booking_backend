import { Seat } from '../models/seat.model';
import { Transaction } from 'sequelize';

export class SeatRepository {
    async findById(
    seatId: number,
    transaction?: Transaction
  ) {
    return Seat.findByPk(seatId, {
      transaction,
      lock: transaction?.LOCK.UPDATE
    });
  }

    async findAll(): Promise<Seat[]> {
        return Seat.findAll();
    }

    async getAvailableSeats(): Promise<Seat[]> {
        return Seat.findAll({ where: { status: 'available' } });
    }

    locked = false;

    async bookSeat(id: number): Promise<boolean> {

        while (this.locked) {
            await new Promise(resolve => setTimeout(resolve, 5))
        }

        this.locked = true;

        try{
        const seat = await this.findById(id);
        if (!seat || seat.status === 'booked') return false;

        seat.status = 'booked';
        await seat.save();
    } finally {
        this.locked = false;
    }
        return true;
    }

    async cancelSeatBooking(id: number): Promise<boolean> {
        const seat = await this.findById(id);

        if(!seat || seat.status === 'available') return false;

        seat.status = 'available';
        await seat.save();

        return true;
    }
}