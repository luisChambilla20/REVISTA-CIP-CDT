import express, { Application } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import dotenv from "dotenv";

dotenv.config();

import authRoutes from "../modules/auth/auth.routes";
import userRoutes from "../modules/users/users.routes";

class Server {
  private app: Application;
  private port: string | number;
  private paths: { [key: string]: string };

  constructor() {
    this.app = express();
    this.port = process.env.PORT || 9000;

    this.paths = {
      auth: "/api/auth",
      users: "/api/users",
    };

    this.middlewares();
    this.routes();
  }

  private middlewares(): void {
    this.app.use(morgan("dev"));
    this.app.use(express.json());
    this.app.use(cors());
    this.app.use(express.static("public"));
    this.app.use(cookieParser());
  }

  private routes(): void {
    this.app.use(this.paths.auth, authRoutes);
    this.app.use(this.paths.users, userRoutes);
  }

  public listen(): void {
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}

export default Server;
