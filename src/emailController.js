import sendEmail from "./nodemailer.js";
import {otpEmailTemplate} from "./emailTemplate.js";
import {validateEmail} from "./utils.js";

export const  healthController = (_, res) => {
    res.status(200).json({
        status: "ok",
        service: "email-service",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
}

export const sendOtpEmail = async (req, res) => {

    const {email, subject} = req.body;
    if(!validateEmail(email) || !subject)
       return  res.status(400).json({
            success: false,
            message: "Invalid request!",
        })
    try{
        const genOtp =  Math.floor(100000 + Math.random() * 900000).toString();

        if(await sendEmail(email, subject, otpEmailTemplate(subject, genOtp)))
            res.status(200).json({ success: true, message: "OTP sent successfully" });
        else
            res.status(400).json({ success: false, message: "Unable to send otp" });
    }catch (e) {
        res
            .status(500)
            .json({ success: false, message: "Internal server error!"});
    }
}