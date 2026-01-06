import { Model, Table, Column, DataType } from "sequelize-typescript";

// export interface Seat {
//     id: number;
//     status: 'available' | 'booked';
// }


@Table
export class Seat extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false,
        defaultValue: 'available'
    })
    status!: 'available' | 'booked';
}
