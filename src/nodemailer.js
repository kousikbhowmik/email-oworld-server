import nodemailer from 'nodemailer'
import {config} from "dotenv";

config();

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});

const sendEmail = async (to, subject, body) => {
    console.log(process.env.EMAIL_USER)
    console.log(process.env.EMAIL_PASSWORD)
    try {
        await transporter.sendMail({
            from: `"oworld" <${process.env.EMAIL_USER}>`,
            to: to,
            subject: subject,
            html: body,
        });
        return true;
    } catch (error) {
        console.error(`Failed to send EMAIL`);
        return false;
    }
};


export default sendEmail;