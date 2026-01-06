import { Seat } from '../models/seat.model';

export class SeatRepository {
    private seats: Seat[] = [
        { id: 1, status: 'available' },
        { id: 2, status: 'available' },
        { id: 3, status: 'available' },
        { id: 4, status: 'available' },
        { id: 5, status: 'available' },
    ];

    async findById(id: number): Promise<Seat | undefined> {
        return this.seats.find(seat => seat.id === id);
    }

    async findAll(): Promise<Seat[]> {
        return this.seats;
    }

    async getAvailableSeats(): Promise<Seat[]> {
        const availableSeats: Seat[] = [];
        this.seats.forEach(seat => {
            if (seat.status === 'available') {
                availableSeats.push(seat);
            }
        });
        return availableSeats;
    }

    async bookSeat(id: number): Promise<boolean> {
        const seat = await this.findById(id);
        if (!seat || seat.status === 'booked') return false;

        //delay
        await new Promise(resolve => setTimeout(resolve, 200))
        //shared mutable state
        seat.status = 'booked';
        return true;
    }
}