import {Router} from "express";
import {healthController, sendOtpEmail} from "./emailController.js";

const emailRouter = Router();

emailRouter.get("/health", healthController);
emailRouter.post("/otp", sendOtpEmail);

export default emailRouter;