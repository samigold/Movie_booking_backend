import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table
export class IdempotencyKey extends Model {
    @Column({ primaryKey: true })
    key!: string;

    @Column(DataType.JSONB)
    response!: any;
}