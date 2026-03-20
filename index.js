import express from 'express'
import cors from 'cors';
import {config} from "dotenv";
import emailRouter from "./src/emailRouter.js";

config();

const app = express();

app.use(cors({
    origin: "*"
}))

app.use(express.json());

app.use(process.env.API_PREFIX || '/', emailRouter);

export default app;