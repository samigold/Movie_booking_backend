import { Table, Model, Column, ForeignKey, DataType } from "sequelize-typescript";
import { Seat } from "./seat.model";

@Table
export class Booking extends Model {
    @ForeignKey(() => Seat)
    @Column
    seatId!: number;

    @Column
    status!: 'pending' | 'paid' | 'failed';
}