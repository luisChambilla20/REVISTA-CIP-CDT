import express from "express";
import cors from "cors";
import "dotenv/config.js"; // Asegúrate de que este import esté al inicio
import cookieParser from "cookie-parser";
import morgan from "morgan";

// RUTAS
import authRoutes from "../modules/auth/auth.routes.js";
import userRoutes from "../modules/users/users.routes.js";

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 9000;

    this.paths = {
      auth: "/api/auth",
      users: "/api/users",
    };

    // SE LLAMAN LOS MIDDLEWARES
    this.middlewares();

    // SE LLAMAN LAS RUTAS
    this.routes();
  }

  middlewares() {
    this.app.use(morgan("dev"));
    this.app.use(express.json());
    this.app.use(cors());
    this.app.use(express.static("public"));
    this.app.use(cookieParser());
  }

  routes() {
    this.app.use(this.paths.auth, authRoutes);
    this.app.use(this.paths.users, userRoutes);
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}

export default Server;
