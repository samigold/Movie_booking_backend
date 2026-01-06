import { sequelize } from "./sequelize";

export const dbconnect = async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connection established successfully.");

        //sync models
        await sequelize.sync({ alter: true });
        console.log("Database synchronized successfully.");
    } catch (error) {
        console.error("Unable to connect to the database:", error);
        throw error;
    }
};

export async function dbclose() {
    try {
        await sequelize.close();
        console.log("Database connection closed successfully.");
    }
    catch (error) {
        console.error("Error closing the database connection:", error);
        throw error;
    }
}