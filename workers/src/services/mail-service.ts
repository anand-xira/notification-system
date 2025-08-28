import { prismaClient } from "../../../backend/dist/config/db-config.js";
import { transporter } from "../config/mail-config.js";

interface JobData {
  id: Number;
  mailFrom: string;
  mailTo: string;
  subject: string;
  text: string;
}

export const sendMail = async (data: JobData) => {
  try {
    if (!data) return { message: "send all fields" };
    const response = await transporter.sendMail({
      from: data.mailFrom,
      to: data.mailTo,
      subject: data.subject,
      text: data.text,
    });

    const updateEmail = await prismaClient.notification.update({
      where: { id: Number(data.id) },
      data: {
        status: "SUCCESS",
      },
    });
    transporter.close();
    return {
      data: response.messageId,
    };
  } catch (error) {
    console.log(error);
    return { message: "error while sending email" };
  }
};
