import nodemailer from "nodemailer";
export const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_EMAIL || "anandpandeyxira@gmail.com",
        pass: process.env.GMAIL_PASS || "eppvlwcovlktlwjb",
    },
});
// export const transporter = nodemailer.createTransport({
//   host: "smtp.ethereal.email",
//   port: 587,
//   auth: {
//     user: "llewellyn.schamberger22@ethereal.email",
//     pass: "V3sZrz6NPq58JSE2tR",
//   },
// });
//# sourceMappingURL=mail-config.js.map