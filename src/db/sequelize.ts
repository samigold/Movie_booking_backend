import { Sequelize } from "sequelize-typescript";  // ← Changed import
import { Seat } from "../models/seat.model";
import { Booking } from "../models/booking.model";
import { IdempotencyKey } from "../models/IdempotencyKey";
import dotenv from "dotenv";

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL as string;

console.log("Connecting to database with URL:", DATABASE_URL);

export const sequelize = new Sequelize(DATABASE_URL, {
    dialect: 'postgres',
    models: [Seat, Booking, IdempotencyKey],
    logging: false,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    },
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});