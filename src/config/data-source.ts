import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "password",
  database: process.env.DB_NAME || "lottery_simulator",
  synchronize: false, // ❌ turn off in production, use migrations instead
  logging: true,
  // entities: [BetEntity, DrawEntity],
  entities: [__dirname + "/../entities/*.{js,ts}"],
  migrations: [__dirname + "/../migrations/*.{ts,js}"],

});
