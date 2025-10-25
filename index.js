import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import * as dotenv from "dotenv";
dotenv.config()

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

app.post("/sendMail", async(req,res)=>{
    const { from, to, subject, html} = req.body
    const response = await transporter.sendMail({
      from,
      to,
      subject,
      html,
    });
    return res.json(response);
})

app.use(((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send({
        msg: 'Something broke!',
        err
    });
}))

app.listen(6900, () => console.log('Server running on port 6900'));